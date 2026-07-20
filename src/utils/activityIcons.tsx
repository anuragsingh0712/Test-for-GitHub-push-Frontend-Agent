import type { ReactNode } from 'react'
import { CheckCircle2, FileUp, UserPlus, Users } from 'lucide-react'

export const activityIcons: Record<string, ReactNode> = {
  'ACT-01': <UserPlus size={18} />,
  'ACT-02': <CheckCircle2 size={18} />,
  'ACT-03': <FileUp size={18} />,
  'ACT-04': <Users size={18} />,
}
