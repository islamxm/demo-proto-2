#ifndef SHADER_NAME
// ==========================================
// МАТРИЦЫ (Масштаб, Поворот, Позиция, Камера)
// ==========================================

// Переводит локальные координаты вершины объекта в мировые координаты сцены
uniform mat4 modelMatrix;        

// Переводит локальные координаты вершины сразу в пространство перед камерой (комбинация modelMatrix + viewMatrix)
uniform mat4 modelViewMatrix;    

// Проекция камеры: сплющивает 3D-координаты перед камерой в 2D-координаты экрана (учитывает угол обзора и перспективу)
uniform mat4 projectionMatrix;   

// Матрица 3x3 для правильного поворота нормалей (чтобы при изменении масштаба объекта свет не сплищивался)
uniform mat3 normalMatrix;       

// Переводит мировые координаты сцены в пространство относительно камеры (по сути — позиция и поворот самой камеры)
uniform mat4 viewMatrix;         

// ==========================================
// ДАННЫЕ КАМЕРЫ
// ==========================================

// Мировые координаты камеры (X, Y, Z). Нужны для расчёта бликов света, отражений и эффектов, зависящих от взгляда
uniform vec3 cameraPosition;     

// Флаг: true — если камера ортографическая (без перспективы), false — если обычная перспективная
uniform bool isOrthographic;     

// ==========================================
// АТРИБУТЫ (Уникальные данные каждой вершины)
// ==========================================

// Локальные координаты вершины (X,Y,Z) относительно центра самого объекта
attribute vec3 position;         

// Вектор нормали — перпендикуляр к поверхности в этой вершине. Нужен для расчёта света и теней
attribute vec3 normal;           

// Основные UV-координаты (U, V) для наложения 2D-текстур на модель (значения от 0.0 до 1.0)
attribute vec2 uv;               

// Вторые UV-координаты (обычно используются под карты теней lightMap или запеченное затенение aoMap)
attribute vec2 uv2;              

// Цвет самой вершины (RGB), если у геометрии включены Vertex Colors
attribute vec3 color;            

// Матрица трансформации конкретной копии объекта при использовании InstancedMesh (для рендера тысяч копий за раз)
attribute mat4 instanceMatrix;   

// Индивидуальный цвет конкретной копии при использовании InstancedMesh
attribute vec3 instanceColor;    

// Индексы костей скелета (до 4 штук), которые управляют этой вершиной при анимации персонажей
attribute vec4 skinIndex;        

// Вес (сила влияния) каждой из 4 костей на эту вершину (значения от 0.0 до 1.0)
attribute vec4 skinWeight;      
#endif

uniform float uTime;
uniform float uWeight;
uniform float uSeed;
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
  vec3 noisePos = position + vec3(uTime * 0.3) + vec3(uSeed * 5.0);
  float n = noiseValue3d(noisePos);
  vNoise = n;

  // float amplitude = 0.04 * uWeight;
  float amplitude = 0.35 * uWeight;
  vec3 displaced = position + normal * (n - 0.5) * amplitude;

  float e = 0.001;

  vec3 tangent = normalize(cross(normal, vec3(0.0, 1.0, 0.0)));
  if(length(tangent) < 0.001) {
    tangent = normalize(cross(normal, vec3(1.0, 0.0, 0.0)));
  }
  vec3 bitangent = normalize(cross(normal, tangent));

  vec3 p1 = position + tangent * e;
  vec3 p2 = position + bitangent * e;

  float n1 = noiseValue3d(p1 + vec3(uTime * 0.3) + vec3(uSeed * 5.0));
  float n2 = noiseValue3d(p2 + vec3(uTime * 0.3) + vec3(uSeed * 5.0));

  vec3 displacedP1 = p1 + normal * (n1 - 0.5) * amplitude;
  vec3 displacedP2 = p2 + normal * (n2 - 0.5) * amplitude;

  vec3 newNormal = normalize(cross(displacedP1 - displaced, displacedP2 - displaced));

  vNormal = normalize(normalMatrix * newNormal);

  vec4 wPosition = modelMatrix * vec4(displaced, 1.0);
  vWorldPosition = wPosition.xyz;
  vDistance = -(modelViewMatrix * vec4(displaced, 1.0)).z;

  gl_Position = projectionMatrix * viewMatrix * wPosition;
}