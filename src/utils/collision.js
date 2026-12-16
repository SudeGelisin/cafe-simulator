// Circle-vs-AABB sliding collision resolution on the XZ ground plane.
// Resolving X and Z axes sequentially allows the barista to glide smoothly along walls,
// counters, and tables instead of getting snagged.

function pushCircleOutOfBox(cx, cz, radius, box) {
  const closestX = Math.max(box.minX, Math.min(cx, box.maxX));
  const closestZ = Math.max(box.minZ, Math.min(cz, box.maxZ));

  const dx = cx - closestX;
  const dz = cz - closestZ;
  const distSq = dx * dx + dz * dz;

  if (distSq >= radius * radius) {
    return { x: cx, z: cz };
  }

  // If center is strictly inside the box, push out via nearest edge
  if (distSq < 1e-8) {
    const leftPen = cx - box.minX;
    const rightPen = box.maxX - cx;
    const topPen = cz - box.minZ;
    const bottomPen = box.maxZ - cz;
    const minPen = Math.min(leftPen, rightPen, topPen, bottomPen);

    if (minPen === leftPen) return { x: box.minX - radius, z: cz };
    if (minPen === rightPen) return { x: box.maxX + radius, z: cz };
    if (minPen === topPen) return { x: cx, z: box.minZ - radius };
    return { x: cx, z: box.maxZ + radius };
  }

  const dist = Math.sqrt(distSq);
  const overlap = radius - dist;
  return {
    x: cx + (dx / dist) * overlap,
    z: cz + (dz / dist) * overlap,
  };
}

export function resolveMovement(currentX, currentZ, targetX, targetZ, radius, colliders, bounds) {
  const totalDx = targetX - currentX;
  const totalDz = targetZ - currentZ;
  const dist = Math.hypot(totalDx, totalDz);
  const maxStep = Math.max(0.1, radius * 0.45);
  const steps = Math.max(1, Math.ceil(dist / maxStep));

  const stepDx = totalDx / steps;
  const stepDz = totalDz / steps;

  let x = currentX;
  let z = currentZ;

  for (let s = 1; s <= steps; s += 1) {
    const stepTargetX = x + stepDx;
    const stepTargetZ = z + stepDz;

    // Pass 1: Resolve X movement against all colliders
    x = Math.max(bounds.minX + radius, Math.min(bounds.maxX - radius, stepTargetX));
    for (let i = 0; i < colliders.length; i += 1) {
      const resolved = pushCircleOutOfBox(x, z, radius, colliders[i]);
      x = resolved.x;
      z = resolved.z;
    }

    // Pass 2: Apply Z movement and resolve again
    z = Math.max(bounds.minZ + radius, Math.min(bounds.maxZ - radius, stepTargetZ));
    for (let i = 0; i < colliders.length; i += 1) {
      const resolved = pushCircleOutOfBox(x, z, radius, colliders[i]);
      x = resolved.x;
      z = resolved.z;
    }

    // Bounds safety clamp
    x = Math.max(bounds.minX + radius, Math.min(bounds.maxX - radius, x));
    z = Math.max(bounds.minZ + radius, Math.min(bounds.maxZ - radius, z));
  }

  return { x, z };
}
