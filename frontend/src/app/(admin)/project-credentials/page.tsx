import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import ProjectCredentails from './components/ProjectCredentails'

export const metadata: Metadata = { title: 'All Projects Credentials' }

const ProjectCredentailsPage = () => {
  return (
    <>
      <PageTItle title="All Project Credentials" />
      <ProjectCredentails />
    </>
  )
}

export default ProjectCredentailsPage
