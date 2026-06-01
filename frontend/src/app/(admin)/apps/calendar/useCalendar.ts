'use client'

import { DateInput, EventClickArg, EventDropArg, EventInput } from '@fullcalendar/core'

import { DateClickArg, Draggable, DropArg } from '@fullcalendar/interaction'

import { useEffect, useMemo, useState } from 'react'

import { useCreateCalenderMutation, useDeleteCalenderMutation, useGetCalenderQuery, useUpdateCalenderMutation } from '@/store/calenderApi'
import { toast } from 'react-toastify'

export type SubmitEventType = {
  title: string
  description: string
  category: string
  start: string
  end: string
}

const useCalendar = () => {
  const [show, setShow] = useState(false)

  const [isEditable, setIsEditable] = useState(false)

  const [eventData, setEventData] = useState<EventInput>()

  const [dateInfo, setDateInfo] = useState<DateClickArg>()

  // API
  const { data, isLoading } = useGetCalenderQuery()

  const [createCalender] = useCreateCalenderMutation()

  const [updateCalender] = useUpdateCalenderMutation()

  const [deleteCalender] = useDeleteCalenderMutation()

  // EVENTS
  const events: EventInput[] = useMemo(() => {
    return (
      data?.map((item) => ({
        id: item._id,

        title: item.title,

        start: item.start,

        end: item.end,

        className: item.category,

        extendedProps: {
          description: item.description,
        },
      })) || []
    )
  }, [data])

  // OPEN MODAL
  const onOpenModal = () => {
    setShow(true)
  }

  // CLOSE MODAL
  const onCloseModal = () => {
    setEventData(undefined)

    setDateInfo(undefined)

    setShow(false)
  }

  // DRAGGABLE EVENTS
  useEffect(() => {
    const draggableEl = document.getElementById('external-events')

    if (draggableEl) {
      new Draggable(draggableEl, {
        itemSelector: '.external-event',
      })
    }
  }, [])

  // DATE CLICK
  const onDateClick = (arg: DateClickArg) => {
    setDateInfo(arg)

    setIsEditable(false)

    onOpenModal()
  }

  // EVENT CLICK
  const onEventClick = (arg: EventClickArg) => {
    const event = {
      id: String(arg.event.id),

      title: arg.event.title,

      start: arg.event.start,

      end: arg.event.end,

      className: arg.event.classNames[0],

      extendedProps: {
        description: arg.event.extendedProps?.description,
      },
    }

    setEventData(event as any)

    setIsEditable(true)

    onOpenModal()
  }

  // DROP EVENT
  const onDrop = async (arg: DropArg) => {
    try {
      const title = arg.draggedEl.title

      if (!title) return

      const formData = new FormData()

      formData.append('title', title)

      formData.append('description', '')

      formData.append('category', arg.draggedEl.dataset.class || '')

      formData.append('start', arg.dateStr)

      formData.append('end', arg.dateStr)

      await createCalender(formData as any).unwrap()
    } catch (error) {
      console.log(error)
    }
  }

  // ADD EVENT

  const onAddEvent = async (data: SubmitEventType) => {
    try {
      console.log('CREATE EVENT', data)

      const response = await createCalender({
        title: data.title,
        description: data.description,
        category: data.category,
        start: data.start,
        end: data.end,
      }).unwrap()

      console.log(response)

      toast.success('Event created successfully')

      onCloseModal()
    } catch (error: any) {
      console.log(error)

      toast.error(error?.data?.message || 'Something went wrong')
    }
  }

  const onUpdateEvent = async (data: SubmitEventType) => {
    try {
      if (!eventData?.id) return

      console.log('UPDATE EVENT', data)

      const response = await updateCalender({
        id: String(eventData.id),

        data: {
          title: data.title,
          description: data.description,
          category: data.category,
          start: data.start,
          end: data.end,
        },
      }).unwrap()

      console.log(response)

      toast.success('Event updated successfully')

      onCloseModal()

      setIsEditable(false)
    } catch (error: any) {
      console.log(error)

      toast.error(error?.data?.message || 'Something went wrong')
    }
  }

  // DELETE EVENT
  const onRemoveEvent = async () => {
    try {
      if (!eventData?.id) return

      await deleteCalender(String(eventData.id)).unwrap()
      toast.success('Event deleted successfully')
      onCloseModal()
    } catch (error) {
      console.log(error)
      toast.error('Something went wrong')
    }
  }

  // EVENT DROP UPDATE

  const onEventDrop = async (arg: EventDropArg) => {
    try {
      await updateCalender({
        id: String(arg.event.id),

        data: {
          title: arg.event.title,

          description: String(arg.event.extendedProps?.description || ''),

          category: arg.event.classNames[0] || '',

          start: String(arg.event.start),

          end: String(arg.event.end),
        },
      }).unwrap()
    } catch (error) {
      console.log(error)
    }
  }

  // CREATE NEW EVENT
  const createNewEvent = () => {
    setIsEditable(false)

    onOpenModal()
  }

  return {
    createNewEvent,

    show,

    onDateClick,

    onEventClick,

    onDrop,

    onEventDrop,

    events,

    onCloseModal,

    isEditable,

    eventData,

    onUpdateEvent,

    onRemoveEvent,

    onAddEvent,

    isLoading,
  }
}

export default useCalendar
