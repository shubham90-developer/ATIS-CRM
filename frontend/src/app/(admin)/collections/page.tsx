import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import AllCollections from './components/AllCollections'
import CollectionDashboard from './components/CollectionDashboard'

export const metadata: Metadata = { title: 'All Collections' }

const CollectionPage = () => {
  return (
    <>
      <PageTItle title="All Collections" />
      <CollectionDashboard />
      <AllCollections />
    </>
  )
}

export default CollectionPage
