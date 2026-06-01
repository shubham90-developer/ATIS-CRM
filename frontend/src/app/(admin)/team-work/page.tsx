import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import KanBan from './components/KanBan'

export const metadata: Metadata = { title: 'MY TEAM WORK' }

const MyTeamWorkPage = () => {
  return (
    <>
      <PageTItle title="Vikas Saini" />
      <KanBan />
    </>
  )
}

export default MyTeamWorkPage
