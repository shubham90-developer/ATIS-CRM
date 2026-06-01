'use client'

import { Button } from 'react-bootstrap'

import IconifyIcon from '@/components/wrappers/IconifyIcon'

import { EventInput } from '@fullcalendar/core'

type Props = {
  createNewEvent: () => void
  events: EventInput[]
}

const SidePanel = ({ createNewEvent, events }: Props) => {
  return (
    <>
      <div className="d-grid">
        <Button variant="primary" type="button" onClick={createNewEvent}>
          <IconifyIcon icon="bx:plus" className="fs-18 me-2" />
          &nbsp;Add New Schedule
        </Button>
      </div>

      <div id="external-events">
        <br />

        <p className="text-muted">All Events</p>

        {events?.map((event, index) => {
          const className = Array.isArray(event.className) ? event.className[0] : String(event.className || 'bg-primary')

          const color = className.replace('bg-', '')

          return (
            <div key={event.id || index} className={`external-event pb-1 bg-soft-${color} text-${color} mb-2`}>
              <span className="icons-center">
                <IconifyIcon icon="bxs:circle" className="me-2 vertical-middle" />

                {event.title}
              </span>
            </div>
          )
        })}
      </div>
    </>
  )
}

export default SidePanel
