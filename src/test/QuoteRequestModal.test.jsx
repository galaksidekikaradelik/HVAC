
import { describe, it, expect, vi, beforeEach } from 'vitest'
import {
  render,
  screen,
  fireEvent,
  waitFor,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { act } from '@testing-library/react'

import QuoteRequestModal from '../components/modals/QuoteRequestModal'
import { createQuoteRequest } from '../services/quoteRequests'

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key, options) => {
      if (options?.count) return `${key} (${options.count})`
      if (options?.step) return `${key} (${options.step}/${options.total})`
      return key
    },
  }),
}))

vi.mock('../services/quoteRequests', () => ({
  createQuoteRequest: vi.fn(),
}))

describe('QuoteRequestModal', () => {
  const onClose = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()

    createQuoteRequest.mockResolvedValue({
      requestNumber: 'RFQ-12345',
    })
  })

  const renderModal = (props = {}) =>
    render(
      <QuoteRequestModal
        isOpen={true}
        onClose={onClose}
        {...props}
      />
    )

  // Step navigation helpers

  const goToStep2 = async (user) => {
  const partNameInput = screen.getByLabelText(
    'quoteModal.fields.partName'
  )

  await user.clear(partNameInput)
  await user.type(partNameInput, 'Compressor')

  await user.click(
    screen.getByRole('button', {
      name: /quoteModal.continue/i,
    })
  )

  await waitFor(() => {
    expect(
      document.getElementById('quote-message')
    ).toBeInTheDocument()
  })
}

  const goToStep3 = async (user) => {
    await goToStep2(user)

    await user.click(
      screen.getByRole('button', {
        name: /quoteModal.continue/i,
      })
    )

    await screen.findByLabelText('quoteModal.fields.fullName')
  }

  const fillContactForm = async (user) => {
    await user.type(
      screen.getByLabelText('quoteModal.fields.fullName'),
      'Test User'
    )

    await user.type(
      screen.getByLabelText('quoteModal.fields.phone'),
      '+994501234567'
    )
  }

  // Modal visibility

  it('isOpen false olduqda modal göstərilməməlidir', () => {
    renderModal({ isOpen: false })

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('isOpen true olduqda modal göstərilməlidir', () => {
    renderModal()

    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('modal düzgün başlıq göstərməlidir', () => {
    renderModal()

    expect(screen.getByText('quoteModal.title')).toBeInTheDocument()
  })

  // Initial values

  it('ilk mərhələ ilə açılmalıdır', () => {
    renderModal()

    expect(
      screen.getByText('quoteModal.steps.partInfo')
    ).toBeInTheDocument()
  })

  it('initialPartCode modelCode sahəsinə yazılmalıdır', () => {
    renderModal({ initialPartCode: 'ABC-123' })

    expect(
      screen.getByLabelText('quoteModal.fields.modelCode')
    ).toHaveValue('ABC-123')
  })

  it('standart quantity dəyəri 1 olmalıdır', () => {
    renderModal()

    expect(
      screen.getByLabelText('quoteModal.fields.quantity')
    ).toHaveValue(1)
  })

  // Step 1 validation

  it('partName boş olduqda növbəti mərhələyə keçməməlidir', async () => {
    const user = userEvent.setup()
    renderModal()

    await user.click(
      screen.getByRole('button', {
        name: /quoteModal.continue/i,
      })
    )

    expect(screen.getByRole('alert')).toHaveTextContent(
      'quoteModal.errors.partNameRequired'
    )

    expect(
      screen.getByText('quoteModal.steps.partInfo')
    ).toBeInTheDocument()
  })

  it('partName boşluqlardan ibarət olduqda qəbul edilməməlidir', async () => {
    const user = userEvent.setup()
    renderModal()

    await user.type(
      screen.getByLabelText('quoteModal.fields.partName'),
      '   '
    )

    await user.click(
      screen.getByRole('button', {
        name: /quoteModal.continue/i,
      })
    )

    expect(screen.getByRole('alert')).toHaveTextContent(
      'quoteModal.errors.partNameRequired'
    )
  })

  it('quantity 0 olduqda xəta göstərilməlidir', async () => {
    const user = userEvent.setup()
    renderModal()

    await user.type(
      screen.getByLabelText('quoteModal.fields.partName'),
      'Compressor'
    )

    const quantity = screen.getByLabelText(
      'quoteModal.fields.quantity'
    )

    await user.clear(quantity)
    await user.type(quantity, '0')

    await user.click(
      screen.getByRole('button', {
        name: /quoteModal.continue/i,
      })
    )

    expect(screen.getByRole('alert')).toHaveTextContent(
      'quoteModal.errors.invalidQuantity'
    )
  })

  it('kəsr quantity qəbul edilməməlidir', async () => {
  const user = userEvent.setup()

  renderModal()

  // Əvvəlcə məcburi partName sahəsini doldururuq
  const partNameInput = screen.getByLabelText(
    'quoteModal.fields.partName'
  )

  await user.type(partNameInput, 'Compressor')

  // Quantity sahəsinə kəsr ədəd daxil edirik
  const quantityInput = screen.getByLabelText(
    'quoteModal.fields.quantity'
  )

  fireEvent.change(quantityInput, {
    target: { value: '1.5' },
  })

  // Növbəti mərhələyə keçirik
  await user.click(
    screen.getByRole('button', {
      name: /quoteModal.continue/i,
    })
  )

  // Kəsr quantity üçün düzgün xəta göstərilməlidir
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'quoteModal.errors.invalidQuantity'
  )

  // Modal birinci mərhələdə qalmalıdır
  expect(partNameInput).toBeInTheDocument()
})

  it('düzgün məlumatlarla ikinci mərhələyə keçməlidir', async () => {
    const user = userEvent.setup()
    renderModal()

    await goToStep2(user)

    expect(
      screen.getByText('quoteModal.steps.requirements')
    ).toBeInTheDocument()
  })

  // Step 2

  it('ikinci mərhələdə message sahəsi göstərilməlidir', async () => {
    const user = userEvent.setup()
    renderModal()

    await goToStep2(user)

    expect(
      screen.getByLabelText('quoteModal.fields.message')
    ).toBeInTheDocument()
  })

  it('message sahəsinə mətn daxil etmək mümkün olmalıdır', async () => {
    const user = userEvent.setup()
    renderModal()

    await goToStep2(user)

    const message = screen.getByLabelText(
      'quoteModal.fields.message'
    )

    await user.type(message, 'Need original compressor')

    expect(message).toHaveValue('Need original compressor')
  })

  it('geri düyməsi əvvəlki mərhələyə qaytarmalıdır', async () => {
    const user = userEvent.setup()
    renderModal()

    await goToStep2(user)

    await user.click(
      screen.getByRole('button', {
        name: /quoteModal.back/i,
      })
    )

    expect(
      screen.getByText('quoteModal.steps.partInfo')
    ).toBeInTheDocument()
  })

  // File upload

  it('icazə verilən PDF faylı əlavə edilməlidir', async () => {
    const user = userEvent.setup()
    renderModal()

    await goToStep2(user)

    const file = new File(
      ['PDF content'],
      'manual.pdf',
      { type: 'application/pdf' }
    )

    const fileInput = document.getElementById('quote-files')

    await user.upload(fileInput, file)

    expect(screen.getByText('manual.pdf')).toBeInTheDocument()
    expect(fileInput.files).toHaveLength(0)
  })

  it('icazə verilməyən fayl formatı qəbul edilməməlidir', async () => {
    const user = userEvent.setup({ applyAccept: false })
    renderModal()

    await goToStep2(user)

    const file = new File(
      ['Executable'],
      'program.exe',
      { type: 'application/octet-stream' }
    )

    await user.upload(
      document.getElementById('quote-files'),
      file
    )

    expect(screen.getByRole('alert')).toHaveTextContent(
      'quoteModal.errors.invalidFileType'
    )

    expect(
      screen.queryByText('program.exe')
    ).not.toBeInTheDocument()
  })

  it('əlavə edilmiş faylı silmək mümkün olmalıdır', async () => {
    const user = userEvent.setup()
    renderModal()

    await goToStep2(user)

    const file = new File(
      ['PDF content'],
      'manual.pdf',
      { type: 'application/pdf' }
    )

    await user.upload(
      document.getElementById('quote-files'),
      file
    )

    expect(screen.getByText('manual.pdf')).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', {
        name: /quoteModal.removeFile/i,
      })
    )

    expect(
      screen.queryByText('manual.pdf')
    ).not.toBeInTheDocument()
  })

 it('10 MB-dan böyük fayl qəbul edilməməlidir', async () => {
  const user = userEvent.setup({ applyAccept: false })
  renderModal()

  await goToStep2(user)

  const largeFile = new File(
    [new Uint8Array(10 * 1024 * 1024 + 1)],
    'large-manual.pdf',
    { type: 'application/pdf' }
  )

  await user.upload(
    document.getElementById('quote-files'),
    largeFile
  )

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'quoteModal.errors.fileTooLarge'
  )

  expect(
    screen.queryByText('large-manual.pdf')
  ).not.toBeInTheDocument()
})

  it('5-dən çox fayl əlavə edilməsinə icazə verməməlidir', async () => {
  const user = userEvent.setup()

  renderModal()
  await goToStep2(user)

  const fileInput = document.getElementById('quote-files')

  // Əvvəlcə 5 fayl əlavə edirik
  const firstFiveFiles = Array.from({ length: 5 }, (_, index) =>
    new File(
      [`Manual ${index + 1}`],
      `manual-${index + 1}.pdf`,
      { type: 'application/pdf' }
    )
  )

  await user.upload(fileInput, firstFiveFiles)

  // İlk 5 faylın əlavə olunduğunu yoxlayırıq
  expect(await screen.findByText('manual-1.pdf')).toBeInTheDocument()
  expect(screen.getByText('manual-2.pdf')).toBeInTheDocument()
  expect(screen.getByText('manual-3.pdf')).toBeInTheDocument()
  expect(screen.getByText('manual-4.pdf')).toBeInTheDocument()
  expect(screen.getByText('manual-5.pdf')).toBeInTheDocument()

  // 6-cı faylı ayrıca əlavə etməyə çalışırıq
  const sixthFile = new File(
    ['Manual 6'],
    'manual-6.pdf',
    { type: 'application/pdf' }
  )

  await user.upload(fileInput, sixthFile)

  // Limit xətası göstərilməlidir
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'quoteModal.errors.maxFiles (5)'
  )

  // İlk 5 fayl qalmalıdır
  expect(screen.getByText('manual-1.pdf')).toBeInTheDocument()
  expect(screen.getByText('manual-5.pdf')).toBeInTheDocument()

  // 6-cı fayl əlavə edilməməlidir
  expect(screen.queryByText('manual-6.pdf')).not.toBeInTheDocument()
})

  it('eyni fayl ikinci dəfə əlavə edilməməlidir', async () => {
    const user = userEvent.setup()
    renderModal()

    await goToStep2(user)

    const file = new File(
      ['PDF content'],
      'manual.pdf',
      { type: 'application/pdf' }
    )

    const fileInput = document.getElementById('quote-files')

    await user.upload(fileInput, file)
    await user.upload(fileInput, file)

    expect(screen.getAllByText('manual.pdf')).toHaveLength(1)
  })

  it('boş fayl siyahısı əlavə ediləndə xəta yaranmamalıdır', async () => {
    const user = userEvent.setup()
    renderModal()

    await goToStep2(user)

    const fileInput = document.getElementById('quote-files')

    fireEvent.change(fileInput, {
      target: { files: [] },
    })

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.queryByText('manual.pdf')).not.toBeInTheDocument()
  })

  it('fayl drag-and-drop ilə əlavə edilməlidir', async () => {
    const user = userEvent.setup()
    renderModal()

    await goToStep2(user)

    const file = new File(
      ['PDF content'],
      'dropped-manual.pdf',
      { type: 'application/pdf' }
    )

    const uploadZone = document.querySelector(
      '.quote-modal__upload-zone'
    )

    fireEvent.drop(uploadZone, {
      dataTransfer: {
        files: [file],
      },
    })

    expect(
      await screen.findByText('dropped-manual.pdf')
    ).toBeInTheDocument()
  })

  // Step 3 validation

  it('üçüncü mərhələyə keçmək mümkün olmalıdır', async () => {
    const user = userEvent.setup()
    renderModal()

    await goToStep3(user)

    expect(
      screen.getByText('quoteModal.steps.contactDelivery')
    ).toBeInTheDocument()
  })

  it('fullName boş olduqda forma göndərilməməlidir', async () => {
    const user = userEvent.setup()
    renderModal()

    await goToStep3(user)

    await user.click(
      screen.getByRole('button', {
        name: /quoteModal.submit/i,
      })
    )

    expect(screen.getByRole('alert')).toHaveTextContent(
      'quoteModal.errors.fullNameRequired'
    )

    expect(createQuoteRequest).not.toHaveBeenCalled()
  })

  it('telefon nömrəsi düzgün olmadıqda xəta göstərilməlidir', async () => {
    const user = userEvent.setup()
    renderModal()

    await goToStep3(user)

    await user.type(
      screen.getByLabelText('quoteModal.fields.fullName'),
      'Test User'
    )

    await user.type(
      screen.getByLabelText('quoteModal.fields.phone'),
      '123'
    )

    await user.click(
      screen.getByRole('button', {
        name: /quoteModal.submit/i,
      })
    )

    expect(screen.getByRole('alert')).toHaveTextContent(
      'quoteModal.errors.invalidPhone'
    )
  })

  it('email düzgün olmadıqda xəta göstərilməlidir', async () => {
    const user = userEvent.setup()
    renderModal()

    await goToStep3(user)

    await user.type(
      screen.getByLabelText('quoteModal.fields.fullName'),
      'Test User'
    )

    await user.type(
      screen.getByLabelText('quoteModal.fields.phone'),
      '+994501234567'
    )

    await user.type(
      screen.getByLabelText('quoteModal.fields.email'),
      'invalid-email'
    )

    await user.click(
      screen.getByRole('button', {
        name: /quoteModal.submit/i,
      })
    )

    expect(screen.getByRole('alert')).toHaveTextContent(
      'quoteModal.errors.invalidEmail'
    )
  })

  it('email boş saxlanıldıqda sorğu göndərilə bilməlidir', async () => {
    const user = userEvent.setup()
    renderModal()

    await goToStep3(user)
    await fillContactForm(user)

    await user.click(
      screen.getByRole('button', {
        name: /quoteModal.submit/i,
      })
    )

    await waitFor(() => {
      expect(createQuoteRequest).toHaveBeenCalledTimes(1)
    })

    expect(createQuoteRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        fullName: 'Test User',
        phone: '+994501234567',
        email: '',
      })
    )
  })

  it('fullName yalnız bir simvoldan ibarət olduqda xəta göstərilməlidir', async () => {
    const user = userEvent.setup()
    renderModal()

    await goToStep3(user)

    await user.type(
      screen.getByLabelText('quoteModal.fields.fullName'),
      'A'
    )

    await user.type(
      screen.getByLabelText('quoteModal.fields.phone'),
      '+994501234567'
    )

    await user.click(
      screen.getByRole('button', {
        name: /quoteModal.submit/i,
      })
    )

    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(createQuoteRequest).not.toHaveBeenCalled()
  })

  // Submission

  it('düzgün məlumatlarla sorğu göndərilməlidir', async () => {
    const user = userEvent.setup()
    renderModal()

    await goToStep3(user)
    await fillContactForm(user)

    await user.type(
      screen.getByLabelText('quoteModal.fields.email'),
      'test@example.com'
    )

    await user.click(
      screen.getByRole('button', {
        name: /quoteModal.submit/i,
      })
    )

    await waitFor(() => {
      expect(createQuoteRequest).toHaveBeenCalledTimes(1)
    })

    expect(createQuoteRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        partName: 'Compressor',
        fullName: 'Test User',
        phone: '+994501234567',
        email: 'test@example.com',
        quantity: '1',
        files: [],
      })
    )
  })

  it('sorğu uğurla göndərildikdə success göstərilməlidir', async () => {
    const user = userEvent.setup()
    renderModal()

    await goToStep3(user)
    await fillContactForm(user)

    await user.click(
      screen.getByRole('button', {
        name: /quoteModal.submit/i,
      })
    )

    expect(
      await screen.findByRole('status')
    ).toHaveTextContent('RFQ-12345')
  })

  it('sorğu nömrəsi olmadıqda success ekranı göstərilməlidir', async () => {
    const user = userEvent.setup()

    createQuoteRequest.mockResolvedValueOnce({
      requestNumber: '',
    })

    renderModal()

    await goToStep3(user)
    await fillContactForm(user)

    await user.click(
      screen.getByRole('button', {
        name: /quoteModal.submit/i,
      })
    )

    expect(
      await screen.findByRole('status')
    ).toBeInTheDocument()

    expect(
      screen.queryByText('RFQ-12345')
    ).not.toBeInTheDocument()
  })

  it('sorğu göndərilməsi uğursuz olduqda xəta göstərilməlidir', async () => {
    const user = userEvent.setup()

    createQuoteRequest.mockRejectedValueOnce(
      new Error('Server error')
    )

    renderModal()

    await goToStep3(user)
    await fillContactForm(user)

    await user.click(
      screen.getByRole('button', {
        name: /quoteModal.submit/i,
      })
    )

    expect(
      await screen.findByRole('alert')
    ).toHaveTextContent('Server error')
  })

  it('server xəta mesajı göndərmədikdə standart xəta göstərilməlidir', async () => {
    const user = userEvent.setup()

    createQuoteRequest.mockRejectedValueOnce(
      new Error('')
    )

    renderModal()

    await goToStep3(user)
    await fillContactForm(user)

    await user.click(
      screen.getByRole('button', {
        name: /quoteModal.submit/i,
      })
    )

    expect(
      await screen.findByRole('alert')
    ).toHaveTextContent('quoteModal.errors.submitFailed')
  })

  it('sorğu göndərilərkən submit düyməsi deaktiv olmalıdır', async () => {
    const user = userEvent.setup()

    let resolveRequest

    createQuoteRequest.mockReturnValueOnce(
      new Promise((resolve) => {
        resolveRequest = resolve
      })
    )

    renderModal()

    await goToStep3(user)
    await fillContactForm(user)

    await user.click(
      screen.getByRole('button', {
        name: /quoteModal.submit/i,
      })
    )

    const submitButton = screen.getByRole('button', {
      name: /quoteModal.sending/i,
    })

    expect(submitButton).toBeDisabled()

    await act(async () => {
        resolveRequest({
            requestNumber: 'RFQ-12345',
        })
    })

    await screen.findByRole('status')
  })

 it('sorğu göndərilərkən modal bağlanmamalıdır', async () => {
    const user = userEvent.setup()

    let resolveRequest

    createQuoteRequest.mockImplementation(
        () =>
        new Promise((resolve) => {
            resolveRequest = resolve
        })
    )

    const onClose = vi.fn()

    render(
        <QuoteRequestModal
        isOpen
        onClose={onClose}
        />
    )

    await goToStep3(user)

    await user.type(
        screen.getByLabelText('quoteModal.fields.fullName'),
        'Test User'
    )

    await user.type(
        screen.getByLabelText('quoteModal.fields.phone'),
        '+994501234567'
    )

    await user.click(
        screen.getByRole('button', {
        name: /quoteModal.submit/i,
        })
    )

    await waitFor(() => {
        expect(createQuoteRequest).toHaveBeenCalled()
    })

    expect(
        screen.getByRole('dialog')
    ).toBeInTheDocument()

    expect(onClose).not.toHaveBeenCalled()

    await act(async () => {
        resolveRequest({
            requestNumber: 'RFQ-12345',
        })
        })
    })

  // Keyboard focus management

  it('Shift+Tab ilk elementdə olduqda son elementə fokus keçirməlidir', () => {
    const getClientRectsSpy = vi
      .spyOn(HTMLElement.prototype, 'getClientRects')
      .mockReturnValue([{ width: 10, height: 10 }])

    renderModal()

    const closeButton = screen.getByRole('button', {
      name: 'quoteModal.close',
    })

    const submitButton = screen.getByRole('button', {
      name: /quoteModal.continue/i,
    })

    closeButton.focus()

    fireEvent.keyDown(document, {
      key: 'Tab',
      shiftKey: true,
    })

    expect(document.activeElement).toBe(submitButton)

    getClientRectsSpy.mockRestore()
  })

  it('Tab son elementdə olduqda ilk elementə fokus keçirməlidir', () => {
    const getClientRectsSpy = vi
      .spyOn(HTMLElement.prototype, 'getClientRects')
      .mockReturnValue([{ width: 10, height: 10 }])

    renderModal()

    const closeButton = screen.getByRole('button', {
      name: 'quoteModal.close',
    })

    const submitButton = screen.getByRole('button', {
      name: /quoteModal.continue/i,
    })

    submitButton.focus()

    fireEvent.keyDown(document, {
      key: 'Tab',
    })

    expect(document.activeElement).toBe(closeButton)

    getClientRectsSpy.mockRestore()
  })

  it('Tab düyməsi ilk və son element arasında olduqda fokus normal işləməlidir', () => {
    const getClientRectsSpy = vi
      .spyOn(HTMLElement.prototype, 'getClientRects')
      .mockReturnValue([{ width: 10, height: 10 }])

    renderModal()

    const partNameInput = screen.getByLabelText(
      'quoteModal.fields.partName'
    )

    partNameInput.focus()

    fireEvent.keyDown(document, {
      key: 'Tab',
    })

    expect(document.activeElement).toBe(partNameInput)

    getClientRectsSpy.mockRestore()
  })

  // Closing

  it('bağlama düyməsi onClose çağırmalıdır', async () => {
    const user = userEvent.setup()
    renderModal()

    await user.click(
      screen.getByRole('button', {
        name: 'quoteModal.close',
      })
    )

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('Escape düyməsi modalı bağlamalıdır', () => {
    renderModal()

    fireEvent.keyDown(document, {
      key: 'Escape',
    })

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('backdrop klik edildikdə modal bağlanmalıdır', () => {
    const { container } = renderModal()

    const backdrop = container.querySelector(
      '.quote-modal__backdrop'
    )

    fireEvent.mouseDown(backdrop)

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('modal daxilində klik edildikdə bağlanmamalıdır', () => {
    renderModal()

    fireEvent.mouseDown(screen.getByRole('dialog'))

    expect(onClose).not.toHaveBeenCalled()
  })
})
