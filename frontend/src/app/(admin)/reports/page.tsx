import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import Reports from './components/Reports'

export const metadata: Metadata = { title: 'Reports' }

const ReportsPage = () => {
  return (
    <>
      <PageTItle title="Reports" />
      <Reports />
    </>
  )
}

export default ReportsPage
