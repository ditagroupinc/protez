export const DONATE_URL = '/donate'

export const ACADEMY_APPLY_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSehTZ_AMk8eNDymp87acvmuPW98imuUzhtHaIbols0PZDhg2A/viewform'

const googleDriveDownloadUrl = (fileId: string) =>
  `https://drive.usercontent.google.com/download?id=${fileId}&export=download&confirm=t`

export const PRACTICAL_GUIDE_PDF_URL = googleDriveDownloadUrl('1n9YIekjSXKtn2U9fBgl75nzh1-UvhMO8')

export const PRACTICAL_GUIDE_PRINT_PDF_URL = googleDriveDownloadUrl(
  '1BtKF0CUfsqV7Y2FMJspAEaRad4NEr3qx'
)

export const ACADEMY_CHARTER_URL =
  'https://drive.google.com/file/d/1f9k_jLqUto8pp26Xgzr2CG-tPt4VFyn1/view?pli=1'
