import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import CoreTeam from './components/CoreTeam'

export const metadata: Metadata = { title: 'All Projects' }

const CoreTeamPage = () => {
  return (
    <>
      <PageTItle title="Core Team" />
      <CoreTeam />
    </>
  )
}

export default CoreTeamPage
