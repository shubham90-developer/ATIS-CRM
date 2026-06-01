import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import ProjectDetails from '../../components/ProjectDetails'

export const metadata: Metadata = { title: 'Project Details' }

const ProjectDetailsPage = () => {
  return (
    <>
      <PageTItle title=" Project Details" />
      <ProjectDetails />
    </>
  )
}

export default ProjectDetailsPage
