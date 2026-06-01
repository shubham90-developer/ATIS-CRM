'use client'

import { useMemo } from 'react'

import { PageType, StatType } from './types'

import { useGetProjectQuery } from '@/store/projectApi'
import { useGetTeamsQuery } from '@/store/coreTeamApi'
import { useGetCollectionQuery } from '@/store/collectionApi'

export const useStateData = () => {
  const { data } = useGetProjectQuery()
  const { data: teams } = useGetTeamsQuery()
  const { data: collectionData = [] } = useGetCollectionQuery()

  // SAFE ARRAY
  const projects = Array.isArray(data) ? data : []
  const totalTeams = Array.isArray(teams) ? teams : []

  const totalProjects = projects.length
  const totalTeammember = totalTeams.length

  const ongoingProjects = projects.filter((item: any) => item?.status === 'in_progress').length

  const completedProjects = projects.filter((item: any) => item?.status === 'completed').length

  const totalCollection = collectionData.reduce((sum: number, item: any) => sum + Number(item.totalAmount || 0), 0)

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`
  }

  const stateData: StatType[] = useMemo(
    () => [
      {
        icon: 'solar:cart-5-bold-duotone',

        name: 'Total Projects',

        amount: String(totalProjects),

        variant: 'success',

        change: '2.3',

        url: '/projects',
      },

      {
        icon: 'bx:award',

        name: 'Ongoing Projects',

        amount: String(ongoingProjects),

        variant: 'success',

        change: '8.1',

        url: '/projects',
      },

      {
        icon: 'bxs:backpack',

        name: 'Complete Projects',

        amount: String(completedProjects),

        variant: 'danger',

        change: '0.3',

        url: '/projects',
      },

      {
        icon: 'bxs:group',

        name: 'Total Team',

        amount: String(totalTeammember),

        variant: 'danger',

        change: '0.3',

        url: '/coreteam',
      },

      {
        icon: 'bx:dollar-circle',

        name: 'Total Collection',

        amount: formatCurrency(totalCollection),

        variant: 'danger',

        change: '10.6',

        url: '/collections',
      },
    ],
    [totalProjects, ongoingProjects, completedProjects, totalTeammember, totalCollection],
  )

  return stateData
}

export const pagesList: PageType[] = [
  {
    path: 'larkon/ecommerce.html',

    views: 465,

    rate: '4.4',

    variant: 'success',
  },

  {
    path: 'larkon/dashboard.html',

    views: 426,

    rate: '20.4',

    variant: 'danger',
  },
]
