import { motion } from 'framer-motion'
import { Edit2 } from 'lucide-react'
import { Card, CardHeader, CardContent } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Separator } from './ui/separator'
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar'
import { StatBadge } from './StatBadge'

export function ProfileCard({ student, onEdit }) {
  const initials = student.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="w-full max-w-[560px]">
        <CardHeader className="items-center text-center">
          <Avatar className="mb-4">
            <AvatarImage src={student.avatar} alt={student.name} />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          
          <h1 className="text-4xl font-bold tracking-tight mb-2">{student.name}</h1>
          
          <Badge className="font-mono text-xs bg-black text-white">
            {student.studentId}
          </Badge>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-3 gap-3 mb-6">
            <StatBadge label="Department" value={student.department.split(' ')[0]} />
            <StatBadge label="Year" value={student.year} />
            <StatBadge label="GPA" value={student.gpa} />
          </div>

          <Separator />

          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold mb-1">Contact</p>
              <p className="text-sm text-[var(--text-muted)]">{student.email}</p>
              <p className="text-sm text-[var(--text-muted)]">{student.phone}</p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-2">Skills</p>
              <div className="flex flex-wrap gap-2">
                {student.skills.map((skill, i) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -2, scale: 1.05 }}
                  >
                    <Badge className="bg-blue-50 text-blue-700 border border-blue-200">
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-1">Bio</p>
              <p className="text-sm text-[var(--text-muted)] italic leading-relaxed">
                {student.bio}
              </p>
            </div>
          </div>

          <Separator />

          <Button onClick={onEdit} className="w-full">
            <Edit2 className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}
