import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import MyWork from './components/MyWork'
import KanBan from './components/KanBan'
import MyWorkList from './components/MyWorkList'

export const metadata: Metadata = { title: 'MY WORK' }

const MyWorkPage = () => {
  return (
    <>
      <PageTItle title="MY WORK" />
      <MyWorkList />
      {/* <MyWork /> */}
      {/* <KanBan /> */}
    </>
  )
}

export default MyWorkPage
