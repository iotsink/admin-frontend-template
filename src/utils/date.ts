import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import duration from 'dayjs/plugin/duration'
import 'dayjs/locale/zh-cn'

dayjs.extend(relativeTime)
dayjs.extend(duration)
dayjs.locale('zh-cn')

/**
 * 格式化日期
 */
export function formatDate(
  date: string | number | Date,
  format: string = 'YYYY-MM-DD HH:mm:ss'
): string {
  return dayjs(date).format(format)
}

/**
 * 相对时间
 */
export function fromNow(date: string | number | Date): string {
  return dayjs(date).fromNow()
}

/**
 * 格式化时长
 */
export function formatDuration(seconds: number): string {
  const d = dayjs.duration(seconds, 'seconds')
  const days = Math.floor(d.asDays())
  const hours = d.hours()
  const minutes = d.minutes()
  const secs = d.seconds()

  const parts: string[] = []
  if (days > 0) parts.push(`${days}天`)
  if (hours > 0) parts.push(`${hours}小时`)
  if (minutes > 0) parts.push(`${minutes}分钟`)
  if (secs > 0 || parts.length === 0) parts.push(`${secs}秒`)

  return parts.join('')
}

/**
 * 获取时间范围
 */
export function getTimeRange(type: 'today' | 'week' | 'month' | 'year'): [Date, Date] {
  const now = dayjs()
  let start: dayjs.Dayjs

  switch (type) {
    case 'today':
      start = now.startOf('day')
      break
    case 'week':
      start = now.subtract(7, 'day')
      break
    case 'month':
      start = now.subtract(30, 'day')
      break
    case 'year':
      start = now.subtract(365, 'day')
      break
    default:
      start = now.startOf('day')
  }

  return [start.toDate(), now.toDate()]
}

export default dayjs

