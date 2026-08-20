/**
 * PIX EMV / BR Code Generator & CRC16 Helper
 * Generates valid standard PIX payload strings for instant QR Code rendering
 */

function formatField(id: string, value: string): string {
  const len = value.length.toString().padStart(2, '0');
  return `${id}${len}${value}`;
}

function crc16Ccitt(str: string): string {
  let crc = 0xffff;
  for (let c = 0; c < str.length; c++) {
    crc ^= str.charCodeAt(c) << 8;
    for (let i = 0; i < 8; i++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export interface PixPayloadParams {
  pixKey: string;
  merchantName: string;
  merchantCity: string;
  amount: number;
  txId?: string;
  description?: string;
}

export function generatePixEmvString({
  pixKey,
  merchantName = 'METODO MANJARO NATURAL',
  merchantCity = 'SAO PAULO',
  amount = 19.90,
  txId = 'CAKTO' + Date.now().toString().slice(-8),
  description = 'Metodo Manjaro Natural'
}: PixPayloadParams): string {
  // Normalize strings (remove accents and special chars for EMV compliance)
  const cleanName = merchantName.normalize('NFD').replace(/[\u0300-\u036f]/g, '').substring(0, 25).toUpperCase();
  const cleanCity = merchantCity.normalize('NFD').replace(/[\u0300-\u036f]/g, '').substring(0, 15).toUpperCase();
  const cleanTxId = txId.replace(/[^A-Za-z0-9]/g, '').substring(0, 25) || 'CAKTO001';
  const formattedAmount = amount.toFixed(2);

  // Field 26: Merchant Account Information (PIX)
  const gui = formatField('00', 'br.gov.bcb.pix');
  const keyField = formatField('01', pixKey);
  const descField = description ? formatField('02', description.substring(0, 40)) : '';
  const merchantAccountInfo = formatField('26', `${gui}${keyField}${descField}`);

  // Field 52: Merchant Category Code
  const mcc = formatField('52', '0000');
  // Field 53: Transaction Currency (986 = BRL)
  const currency = formatField('53', '986');
  // Field 54: Transaction Amount
  const amountField = formatField('54', formattedAmount);
  // Field 58: Country Code
  const country = formatField('58', 'BR');
  // Field 59: Merchant Name
  const nameField = formatField('59', cleanName);
  // Field 60: Merchant City
  const cityField = formatField('60', cleanCity);
  // Field 62: Additional Data Field Template
  const refLabel = formatField('05', cleanTxId);
  const additionalData = formatField('62', refLabel);

  // Payload without CRC
  const rawPayload = `000201${merchantAccountInfo}${mcc}${currency}${amountField}${country}${nameField}${cityField}${additionalData}6304`;
  
  // Calculate CRC16
  const checksum = crc16Ccitt(rawPayload);
  return `${rawPayload}${checksum}`;
}
