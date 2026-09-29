struct Part {
  viewProjection: mat4x4f,
  model: mat4x4f,
  color: vec4f,
  params: vec4f,
};
@group(0) @binding(0) var<uniform> part: Part;

struct VertexOut {
  @builtin(position) position: vec4f,
  @location(0) normal: vec3f,
  @location(1) local: vec3f,
};

@vertex
fn vs_main(@location(0) position: vec3f, @location(1) normal: vec3f) -> VertexOut {
  var out: VertexOut;
  out.position = part.viewProjection * part.model * vec4f(position, 1.0);
  out.normal = normalize((part.model * vec4f(normal, 0.0)).xyz);
  out.local = position;
  return out;
}

@fragment
fn fs_main(input: VertexOut) -> @location(0) vec4f {
  let kind = part.params.x;
  if (kind > 1.5) {
    if (length(input.local.xz * 2.0) > 1.0) {
      discard;
    }
    let a = part.color.a;
    return vec4f(part.color.rgb * a, a);
  }
  if (kind > 0.5) {
    return vec4f(part.color.rgb, 1.0);
  }
  let light = normalize(vec3f(-0.45, 0.8, 0.55));
  let diffuse = max(dot(normalize(input.normal), light), 0.0);
  let shade = 0.8 + diffuse * 0.28;
  return vec4f(min(part.color.rgb * shade, vec3f(1.0)), 1.0);
}
