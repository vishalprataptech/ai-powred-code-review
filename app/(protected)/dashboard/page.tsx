import React from 'react'
import { UserMenuWithSession } from '@/features/auth/components/user-menu'

function DashBoard() {
  return (
    <div>
      <UserMenuWithSession variant='compact'/>
    </div>
  )
}

export default DashBoard