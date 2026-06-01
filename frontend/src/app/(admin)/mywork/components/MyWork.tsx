import React from 'react'
import AddTaskDrawer from './AddTaskDrawer'
import IconifyIcon from '@/components/wrappers/IconifyIcon'

const MyWork = () => {
  return (
    <>
      <div>
        <div className="d-flex justify-content-end align-items-center gap-2 flex-wrap">
          {/* Add Button */}
          <AddTaskDrawer />
        </div>
      </div>
    </>
  )
}

export default MyWork
