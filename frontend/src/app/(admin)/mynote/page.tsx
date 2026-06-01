import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import MyNote from './components/MyNote'

export const metadata: Metadata = { title: 'MY NOTE' }

const MyNotePage = () => {
  return (
    <>
      <PageTItle title="MY NOTE" />
      <MyNote />
    </>
  )
}

export default MyNotePage
