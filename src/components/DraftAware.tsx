import Box from '@mui/material/Box'
import { isDraft } from '../content/projects'
import { color } from '../theme/tokens'

// A value still in [brackets] in projects.ts is a draft: it shows with a
// dashed brass outline until it is confirmed and the brackets come off.
export function DraftAware({ value }: { value: string }) {
  if (!isDraft(value)) return <>{value}</>
  return (
    <Box
      component="span"
      title="Draft: confirm before publishing"
      sx={{ display: 'inline', px: 1, borderRadius: '4px', color: 'inherit', outline: `1px dashed ${color.brass}`, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}
    >
      {value}
    </Box>
  )
}
