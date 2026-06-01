import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import AllProjects from './components/AllProjects'

export const metadata: Metadata = { title: 'All Projects' }

const ProjectPage = () => {
  return (
    <>
      <PageTItle title="All Projects" />
      <AllProjects />
    </>
  )
}

export default ProjectPage
