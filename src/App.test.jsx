// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders the brand hero heading on the home page', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /aura/i })).toBeInTheDocument()
  })

  it('submits the newsletter form and confirms the signup', async () => {
    render(<App />)
    fireEvent.change(screen.getByPlaceholderText(/email address/i), {
      target: { value: 'reader@example.com' },
    })
    fireEvent.click(screen.getByRole('button', { name: /subscribe/i }))

    expect(await screen.findByText(/thanks for subscribing/i)).toBeInTheDocument()
  })
})
