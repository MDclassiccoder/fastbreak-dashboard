import { Suspense } from 'react'
import { getUser } from '@/actions/auth'
import { redirect } from 'next/navigation'
import DashboardContent from './dashboard-content'

export default async function DashboardPage() {
  const user = await getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Suspense fallback={<div className="p-8">Loading...</div>}>
        <DashboardContent user={user} />
      </Suspense>
    </div>
  )
}