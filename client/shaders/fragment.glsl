/*
uniform sampler2D uImage1;
uniform sampler2D uImage2;
uniform sampler2D uImage3;
uniform sampler2D uImage4;
uniform sampler2D uImage5;
uniform sampler2D uImage6;
uniform sampler2D uImage7;
uniform float uTime;
uniform float uTimeline;
uniform float uStartIndex;
uniform float uEndIndex;

varying vec2 vUv;
#define NUM_OCTAVES 5

float rand(vec2 n) { 
    return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);
}

float noise(vec2 p){
    vec2 ip = floor(p);
    vec2 u = fract(p);
    u = u*u*(3.0-2.0*u);
    
    float res = mix(
        mix(rand(ip), rand(ip + vec2(1.0, 0.0)), u.x),
        mix(rand(ip + vec2(0.0, 1.0)), rand(ip + vec2(1.0, 1.0)), u.x), u.y);
    return res * res;
}

float fbm(vec2 x) {
    float v = 0.0;
    float a = 0.625;
    vec2 shift = vec2(100);
    mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
    for (int i = 0; i < NUM_OCTAVES; ++i) {
        v += a * noise(x);
        x = rot * x * 2.0 + shift;
        a *= 0.5;
    }
    return v;
}

vec4 sampleColor(int index, vec2 uv) {
    if (index == 0) return texture2D(uImage1, uv);
    if (index == 1) return texture2D(uImage2, uv);
    if (index == 2) return texture2D(uImage3, uv);
    if (index == 3) return texture2D(uImage4, uv);
    if (index == 4) return texture2D(uImage5, uv);
    if (index == 5) return texture2D(uImage6, uv);
    if (index == 6) return texture2D(uImage7, uv);
    return vec4(1.0); // Default color (white) if index is out of bounds
}

void main() {
    vec2 uv = vUv;
    uv -= 0.5;

    float wave = fbm(2.5 * uv + uTime / 20.0)*2.25;
    float strength = smoothstep(0.0, 1.0, uTimeline) - smoothstep(2.0, 3.0, uTimeline);
    float distort = mix(1.0, 1.2 + strength * 0.625, wave);

    uv *= distort;
    uv += 0.5;

    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
        discard;
    }

    int startIdx = int(uStartIndex);
    int endIdx = int(uEndIndex);

    startIdx = clamp(startIdx, 0, 6);
    endIdx = clamp(endIdx, 0, 6);

    vec4 startTexture = sampleColor(startIdx, uv);
    vec4 endTexture = sampleColor(endIdx, uv);

    float changeTimeline = smoothstep(0.5, 2.0, uTimeline);
    float mixer = smoothstep(0.0, 1.0, changeTimeline);
    vec4 tex = mix(startTexture, endTexture, mixer);

    gl_FragColor = tex;
}
*/
/*
uniform float uTime;
uniform sampler2D uImage1;
uniform sampler2D uImage2;
uniform float uTimeline;

varying vec2 vUv;

void main() {
    vec2 uv = vUv; // Use UV coordinates for texture sampling

    // Blend between two textures based on uTimeline
    vec4 texture1 = texture2D(uImage1, uv);
    vec4 texture2 = texture2D(uImage2, uv);
    vec4 finalTexture = mix(texture1, texture2, uTimeline);

    gl_FragColor = finalTexture;
}
*/
varying vec2 vUv;

uniform sampler2D uImage1;
uniform sampler2D uImage2;
uniform sampler2D uImage3;
uniform sampler2D uImage4;
uniform sampler2D uImage5;
uniform sampler2D uImage6;
uniform sampler2D uImage7;
uniform float uTime;
uniform float uTimeline;
uniform float uStartIndex;
uniform float uEndIndex;

#define NUM_OCTAVES 5

float rand(vec2 n) { 
    return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);
}

float noise(vec2 p){
    vec2 ip = floor(p);
    vec2 u = fract(p);
    u = u*u*(3.0-2.0*u);
    
    float res = mix(
        mix(rand(ip), rand(ip + vec2(1.0, 0.0)), u.x),
        mix(rand(ip + vec2(0.0, 1.0)), rand(ip + vec2(1.0, 1.0)), u.x), u.y);
    return res * res;
}

float fbm(vec2 x) {
    float v = 0.0;
    float a = 0.625;
    vec2 shift = vec2(100);
    mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
    for (int i = 0; i < NUM_OCTAVES; ++i) {
        v += a * noise(x);
        x = rot * x * 2.0 + shift;
        a *= 0.5;
    }
    return v;
}

vec4 sampleColor(int index, vec2 uv) {
    if (index == 0) return texture2D(uImage1, uv);
    if (index == 1) return texture2D(uImage2, uv);
    if (index == 2) return texture2D(uImage3, uv);
    if (index == 3) return texture2D(uImage4, uv);
    if (index == 4) return texture2D(uImage5, uv);
    if (index == 5) return texture2D(uImage6, uv);
    if (index == 6) return texture2D(uImage7, uv);
    return vec4(1.0); // Default color (white) if index is out of bounds
}

void main() {
    vec2 uv = vUv;
    uv -= 0.5;

    // Generate noise-based wave distortion
    float wave = fbm(2.5 * uv + uTime / 20.0) * 2.25;
    
    // Adjust strength of distortion with smoothstep (fixed timeline range)
    float strength = smoothstep(0.0, 1.0, uTimeline);
    
    // Apply distortion based on noise
    float distort = mix(1.0, 1.2 + strength * 0.3, wave);

    // Apply distortion to UV coordinates
    uv *= distort;
    uv += 0.5;
    
    // Ensure UV stays within valid bounds
    uv = clamp(uv, 0.0, 1.0);

    // Clamp the texture indices to avoid out-of-bound access
    int startIdx = clamp(int(uStartIndex), 0, 6);
    int endIdx = clamp(int(uEndIndex), 0, 6);

    // Sample textures based on start and end indices
    vec4 startTexture = sampleColor(startIdx, uv);
    vec4 endTexture = sampleColor(endIdx, uv);

    // Simple mix based on uTimeline for transition between textures
    float mixer = smoothstep(0.0, 1.0, uTimeline);
    vec4 tex = mix(startTexture, endTexture, mixer);

    // Output the final color
    gl_FragColor = tex;
}
