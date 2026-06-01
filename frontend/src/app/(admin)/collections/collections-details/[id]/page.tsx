import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import CollectionDetails from '../components/CollectionDetails'

export const metadata: Metadata = { title: ' Collections Details' }

const CollectionDetailsPage = () => {
  return (
    <>
      <PageTItle title=" Collections Details" />
      <CollectionDetails />
    </>
  )
}

export default CollectionDetailsPage
