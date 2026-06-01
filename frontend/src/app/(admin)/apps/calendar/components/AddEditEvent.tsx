'use client'

import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

import { Button, Col, Modal, ModalBody, ModalHeader, ModalTitle, Row } from 'react-bootstrap'

import SelectFormInput from '@/components/form/SelectFormInput'
import TextFormInput from '@/components/form/TextFormInput'
import CustomFlatpickr from '@/components/CustomFlatpickr'

import type { CalendarFormType } from '@/types/component-props'
import type { SubmitEventType } from '../useCalendar'
import TextAreaFormInput from '@/components/form/TextAreaFormInput'

const eventFormSchema = yup.object({
  title: yup.string().required('Please enter event title'),

  description: yup.string().required('Please enter event description'),

  start: yup.string().required('Please select start date'),

  end: yup.string().required('Please select end date'),

  category: yup.string().required('Please select event category'),
})

type FormValues = yup.InferType<typeof eventFormSchema>

const AddEditEvent = ({ eventData, isEditable, onAddEvent, onRemoveEvent, onUpdateEvent, open, toggle }: CalendarFormType) => {
  const { handleSubmit, control, setValue, reset } = useForm<FormValues>({
    resolver: yupResolver(eventFormSchema),

    defaultValues: {
      title: '',
      description: '',
      start: '',
      end: '',
      category: 'bg-danger',
    },
  })

  // EDIT VALUES

  useEffect(() => {
    if (eventData) {
      // FORMAT DATE
      const formatDate = (date: any) => {
        if (!date) return ''

        return new Date(date).toISOString().split('T')[0]
      }

      setValue('title', String(eventData?.title || ''))

      setValue('description', String(eventData?.extendedProps?.description || ''))

      setValue('start', formatDate(eventData?.start))

      setValue('end', formatDate(eventData?.end))

      setValue('category', Array.isArray(eventData?.className) ? eventData.className[0] : String(eventData?.className || 'bg-danger'))
    }
  }, [eventData, setValue])

  // RESET
  useEffect(() => {
    if (!open) {
      reset()
    }
  }, [open, reset])

  // SUBMIT

  const onSubmitEvent = async (data: any) => {
    console.log('FORM DATA', data)

    const payload = {
      title: data.title,
      description: data.description,
      category: data.category,
      start: data.start,
      end: data.end,
    }

    console.log('PAYLOAD', payload)

    try {
      if (isEditable) {
        await onUpdateEvent?.(payload)
      } else {
        await onAddEvent?.(payload)
      }
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <Modal show={open} onHide={toggle} centered>
      <form onSubmit={handleSubmit(onSubmitEvent)}>
        <ModalHeader closeButton>
          <ModalTitle as="h5">{isEditable ? 'Edit Event' : 'Add Event'}</ModalTitle>
        </ModalHeader>

        <ModalBody>
          <Row>
            {/* TITLE */}
            <Col xs={12}>
              <TextFormInput control={control} name="title" containerClassName="mb-3" label="Event Name" placeholder="" />
            </Col>

            {/* DESCRIPTION */}
            <Col xs={12}>
              <TextAreaFormInput control={control} name="description" containerClassName="mb-3" label="Description" placeholder="" />
            </Col>

            {/* START DATE */}
            <Col xs={12}>
              <label className="form-label">Start Date</label>

              <Controller
                control={control}
                name="start"
                render={({ field }) => (
                  <CustomFlatpickr
                    className="form-control"
                    placeholder="Select Date"
                    value={field.value}
                    onChange={(selectedDates, dateStr) => {
                      field.onChange(dateStr)
                    }}
                    options={{
                      enableTime: false,
                      dateFormat: 'Y-m-d',
                    }}
                  />
                )}
              />
            </Col>

            {/* END DATE */}
            <Col xs={12} className="mt-3">
              <label className="form-label">End Date</label>

              <Controller
                control={control}
                name="end"
                render={({ field }) => (
                  <CustomFlatpickr
                    className="form-control"
                    placeholder="Select Date"
                    value={field.value}
                    onChange={(selectedDates, dateStr) => {
                      field.onChange(dateStr)
                    }}
                    options={{
                      enableTime: false,
                      dateFormat: 'Y-m-d',
                    }}
                  />
                )}
              />
            </Col>

            {/* CATEGORY */}
            <Col xs={12} className="mt-3">
              <SelectFormInput
                control={control}
                name="category"
                label="Category"
                containerClassName="mb-3"
                options={[
                  {
                    value: 'bg-primary',
                    label: 'Blue',
                  },
                  {
                    value: 'bg-secondary',
                    label: 'Gray Dark',
                  },
                  {
                    value: 'bg-success',
                    label: 'Green',
                  },
                  {
                    value: 'bg-info',
                    label: 'Cyan',
                  },
                  {
                    value: 'bg-warning',
                    label: 'Yellow',
                  },
                  {
                    value: 'bg-danger',
                    label: 'Red',
                  },
                  {
                    value: 'bg-dark',
                    label: 'Dark',
                  },
                ]}
              />
            </Col>
          </Row>

          {/* BUTTONS */}
          <Row className="mt-4">
            <Col xs={6}>
              {isEditable && (
                <button onClick={onRemoveEvent} type="button" className="btn btn-danger">
                  Delete
                </button>
              )}
            </Col>

            <Col xs={6} className="text-end">
              <Button variant="light" type="button" className="me-1" onClick={toggle}>
                Cancel
              </Button>

              <Button variant="primary" type="submit">
                Save
              </Button>
            </Col>
          </Row>
        </ModalBody>
      </form>
    </Modal>
  )
}

export default AddEditEvent
