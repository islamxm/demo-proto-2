#ifndef SHADER_NAME
// ==========================================
// ТОЧНОСТЬ ВЫЧИСЛЕНИЙ
// ==========================================

// Высокая точность для чисел с плавающей точкой (float). 
// В фрагментном шейдере обязательна, чтобы не было артефактов на градиентах и при расчёте света
precision highp float;

// ==========================================
// МАТРИЦЫ И КАМЕРА
// ==========================================

// Переводит мировые координаты сцены в пространство относительно камеры (позиция и поворот камеры)
uniform mat4 viewMatrix;

// Мировые координаты камеры (X, Y, Z). Нужны для расчёта бликов, отражений, тумана и спецэффектов
uniform vec3 cameraPosition;

// Флаг: true — если используется ортографическая камера (без перспективы), false — обычная перспективная
uniform bool isOrthographic;
#endif

uniform vec3 uColor;
uniform float uTime;
uniform float uSeed;
uniform vec3 uFogColor;
varying vec3 vNormal;
varying vec3 vWorldPosition;
varying float vNoise;
varying float vDistance;

float hash31(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}

float noiseValue3d(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);

  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

  return mix(mix(mix(hash31(i + vec3(0.0, 0.0, 0.0)), hash31(i + vec3(1.0, 0.0, 0.0)), u.x), mix(hash31(i + vec3(0.0, 1.0, 0.0)), hash31(i + vec3(1.0, 1.0, 0.0)), u.x), u.y), mix(mix(hash31(i + vec3(0.0, 0.0, 1.0)), hash31(i + vec3(1.0, 0.0, 1.0)), u.x), mix(hash31(i + vec3(0.0, 1.0, 1.0)), hash31(i + vec3(1.0, 1.0, 1.0)), u.x), u.y), u.z);
}

void main() {
  float ambientLight = 0.2;
  vec3 normal = normalize(vNormal);
  vec3 lightDir = vec3(0.0, 0.0, 1.0);
  float NdotV = max(dot(normal, lightDir), 0.0);
  float light = ambientLight + NdotV;
  vec3 objectColor = uColor * light;

  // 1. Сдвинули границы ближе к камере и сузили диапазон (было 30.0 -> 100.0)
  // Переход происходит за 45 units вместо 70, то есть на 55% быстрее
  float startDistance = 15.0;
  float maxDistance = 60.0;

  float factor = clamp((vDistance - startDistance) / (maxDistance - startDistance), 0.0, 1.0);

  // Оставляем линейным, но за счет сужения диапазона он стал крутым
  float fogFactor = factor;

  // 2. Подняли потолок затухания с 0.45 до 0.75 (объект реально растворяется в фоне)
  float maxFogIntensity = 0.75;
  vec3 finalColor = mix(objectColor, uFogColor, fogFactor * maxFogIntensity);

  // 3. Уменьшили минимальную альфу до 0.2 (чтобы дальние объекты считывались полупрозрачной дымкой)
  float minAlpha = 0.2;
  float alpha = mix(1.0, minAlpha, fogFactor);

  gl_FragColor = vec4(finalColor, alpha);
}