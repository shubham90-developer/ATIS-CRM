import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import KanBan from '../components/KanBan'

export const metadata: Metadata = { title: 'MY WORK DETAILS' }

const MyWorkDetailPage = () => {
  return (
    <>
      <PageTItle title="MY WORK DETAILS" />
      <KanBan />
    </>
  )
}

export default MyWorkDetailPage
