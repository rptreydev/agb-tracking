export interface ParsedPosition {
  deviceIdentifier: string; // IMEI or serial number
  latitude: number;
  longitude: number;
  speed: number | null; // km/h
  heading: number | null; // 0-359 degrees
  satellites: number | null;
  hdop: number | null;
  deviceTime: Date;
  ignition: boolean | null;
  rawData?: Record<string, unknown>;
}

export type ParseResult =
  | { success: true; positions: ParsedPosition[] }
  | { success: false; error: string; rawHex: string };

export interface IGpsProtocol {
  readonly name: string;
  canHandle(buffer: Buffer): boolean;
  parse(buffer: Buffer): ParseResult;
  buildAck(buffer: Buffer): Buffer | null;
}
