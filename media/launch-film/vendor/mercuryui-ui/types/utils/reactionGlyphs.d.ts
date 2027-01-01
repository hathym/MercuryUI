export interface GlyphDef {
    id: string;
    label: string;
    d: string;
    dots?: ReadonlyArray<readonly [number, number]>;
}
export declare const GLYPH_DEFS: readonly GlyphDef[];
export declare const GLYPH_MAP: Map<string, GlyphDef>;
export declare function GlyphSvg({ def, size }: {
    def: GlyphDef;
    size?: number;
}): import("react").JSX.Element;
