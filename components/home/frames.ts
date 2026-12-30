/**
 * A frame pack is: uint16 count, count x uint16 positions (in quarter steps), then that many WebP files end to end.
 * All little-endian. A WebP states its own length in bytes 4-7, so no offsets are stored.
 */
export function splitPack(buf: ArrayBuffer): [position: number, webp: Blob][] {
  const view = new DataView(buf);
  const count = view.getUint16(0, true);
  let at = 2 + count * 2;
  return Array.from({ length: count }, (_, i) => {
    const end = at + 8 + view.getUint32(at + 4, true);
    if (end > buf.byteLength) throw new RangeError('frame pack is cut short');
    const webp = new Blob([buf.slice(at, end)], { type: 'image/webp' });
    at = end;
    return [view.getUint16(2 + i * 2, true) / 4, webp];
  });
}
