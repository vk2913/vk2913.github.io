declare module 'ogl' {
  export class Renderer {
    gl: WebGL2RenderingContext & { canvas: HTMLCanvasElement };
    isWebgl2: boolean;
    dpr: number;
    constructor(options?: Record<string, unknown>);
    setSize(width: number, height: number): void;
    render(options: {
      scene: Mesh;
      target?: RenderTarget;
      clear?: boolean;
    }): void;
  }

  export class Triangle {
    constructor(gl: WebGL2RenderingContext);
  }

  export class Texture {
    texture: WebGLTexture | null;
    constructor(gl: WebGL2RenderingContext, options?: Record<string, unknown>);
  }

  export class RenderTarget {
    buffer: WebGLFramebuffer | null;
    texture: Texture;
    width: number;
    height: number;
    constructor(gl: WebGL2RenderingContext, options?: Record<string, unknown>);
  }

  export class Program {
    uniforms: Record<string, { value: unknown }>;
    constructor(
      gl: WebGL2RenderingContext,
      options: {
        vertex: string;
        fragment: string;
        uniforms?: Record<string, { value: unknown }>;
        depthTest?: boolean;
        depthWrite?: boolean;
      }
    );
  }

  export class Mesh {
    program: Program;
    constructor(
      gl: WebGL2RenderingContext,
      options: { geometry: Triangle; program: Program }
    );
  }
}
