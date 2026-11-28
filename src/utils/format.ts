export function formatVnd(amount: number): string {
  return `${new Intl.NumberFormat('vi-VN').format(amount)} ₫`;
}

export function formatStarLabel(stars: number): string {
  return `${stars} Sao OCOP`;
}
