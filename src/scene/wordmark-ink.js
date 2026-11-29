export const wordmarkInk = `
vec3 wordmarkMetal(float x, float y, float seed) {
  float bands = max(
    max(exp(-pow((x - 0.14) / 0.07, 2.0)), exp(-pow((x - 0.32) / 0.035, 2.0))),
    max(exp(-pow((x - 0.51) / 0.06, 2.0)), exp(-pow((x - 0.86) / 0.055, 2.0)))
  );
  float grain = 0.82 + 0.18 * sin(y * 230.0 + 0.4 * sin(y * 581.0));
  vec3 metal = mix(vec3(0.04, 0.31, 0.73), vec3(0.33, 0.74, 1.0), bands) * grain;
  metal = mix(metal, vec3(0.69, 0.9, 1.0), 0.18 * step(0.88, seed));
  metal *= 0.86;
  return metal;
}
`;
