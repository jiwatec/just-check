'use client'
import { useState } from 'react'

export default function GmailGenerator() {
  const [generatedEmail, setGeneratedEmail] = useState('')
  const [copiedMessage, setCopiedMessage] = useState('')

  // Random word lists for email generation
  const adjectives = ['cool', 'super', 'awesome', 'smart', 'happy', 'lucky', 'bright', 'swift', 'bold', 'quick', 'royal', 'epic', 'mega', 'ultra', 'prime']
  const nouns = ['tiger', 'eagle', 'dragon', 'wolf', 'lion', 'falcon', 'panda', 'phoenix', 'star', 'thunder', 'blaze', 'shadow', 'storm', 'legend', 'ninja']

  // Generate random email
  const generateEmail = () => {
    const randomAdjective = adjectives[Math.floor(Math.random() * adjectives.length)]
    const randomNoun = nouns[Math.floor(Math.random() * nouns.length)]
    const randomNumber = Math.floor(Math.random() * 9999)
    
    const styles = [
      `${randomAdjective}${randomNoun}${randomNumber}@gmail.com`,
      `${randomAdjective}.${randomNoun}${randomNumber}@gmail.com`,
      `${randomAdjective}_${randomNoun}${randomNumber}@gmail.com`,
      `${randomNoun}${randomAdjective}${randomNumber}@gmail.com`,
      `${randomAdjective}${randomNumber}${randomNoun}@gmail.com`
    ]
    
    const randomStyle = styles[Math.floor(Math.random() * styles.length)]
    setGeneratedEmail(randomStyle)
    setCopiedMessage('')
  }

  // FIXED: Copy to clipboard with fallback method
  const copyToClipboard = async () => {
    try {
      // Try modern clipboard API first
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(generatedEmail)
        setCopiedMessage('✓ Copied')
      } else {
        // Fallback method for older browsers or insecure contexts
        const textArea = document.createElement('textarea')
        textArea.value = generatedEmail
        textArea.style.position = 'absolute'
        textArea.style.left = '-999999px'
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand('copy')
        document.body.removeChild(textArea)
        setCopiedMessage('✓ Copied')
      }
      setTimeout(() => setCopiedMessage(''), 2000)
    } catch (error) {
      setCopiedMessage('Failed to copy')
      console.error('Copy failed:', error)
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.notesContainer}>
        {/* iPhone Notes Header */}
        <div style={styles.header}>
          <div style={styles.headerLeft}>
            <span style={styles.backButton}>‹ Notes</span>
          </div>
          <div style={styles.headerRight}>
            <button onClick={generateEmail} style={styles.headerButton}>Generate</button>
          </div>
        </div>

        {/* Notes Content */}
        <div style={styles.content}>
          <div style={styles.dateTime}>
            {new Date().toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric', 
              year: 'numeric',
              hour: 'numeric',
              minute: '2-digit'
            })}
          </div>

          <h1 style={styles.title}>Gmail Generator</h1>

          <div style={styles.noteBody}>
            {generatedEmail ? (
              <>
                <p style={styles.label}>Generated Email:</p>
                <div style={styles.emailBox}>
                  <p style={styles.emailText}>{generatedEmail}</p>
                </div>
                <button onClick={copyToClipboard} style={styles.copyButton}>
                  {copiedMessage || '📋 Copy Email'}
                </button>
              </>
            ) : (
              <p style={styles.instructionText}>
                Tap "Generate" above to create a random Gmail address
              </p>
            )}

            <div style={styles.divider}></div>

            <p style={styles.infoText}>How it works:</p>
            <p style={styles.infoText}>• Combines random words & numbers</p>
            <p style={styles.infoText}>• Creates unique Gmail addresses</p>
            <p style={styles.infoText}>• Tap generate for new email</p>
            <p style={styles.infoText}>• Tap copy to use anywhere</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// iPhone Notes App Styles
const styles = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#000000',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", system-ui, sans-serif'
  },
  notesContainer: {
    width: '100%',
    maxWidth: '600px',
    backgroundColor: '#FFFDEA',
    borderRadius: '12px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
    overflow: 'hidden',
    minHeight: '500px'
  },
  header: {
    backgroundColor: '#F7F5E8',
    borderBottom: '1px solid #E0DCCA',
    padding: '12px 16px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  headerLeft: {
    flex: 1
  },
  backButton: {
    color: '#FF9500',
    fontSize: '17px',
    cursor: 'pointer',
    fontWeight: '400'
  },
  headerRight: {
    flex: 1,
    textAlign: 'right'
  },
  headerButton: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#FF9500',
    fontSize: '17px',
    cursor: 'pointer',
    fontWeight: '600',
    padding: '0'
  },
  content: {
    padding: '20px 24px',
    backgroundColor: '#FFFDEA'
  },
  dateTime: {
    fontSize: '13px',
    color: '#999999',
    marginBottom: '8px',
    fontWeight: '400'
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#000000',
    margin: '0 0 20px 0',
    letterSpacing: '-0.5px'
  },
  noteBody: {
    fontSize: '17px',
    lineHeight: '1.6',
    color: '#000000'
  },
  label: {
    fontSize: '15px',
    color: '#666666',
    margin: '0 0 8px 0',
    fontWeight: '500'
  },
  emailBox: {
    backgroundColor: '#F7F5E8',
    padding: '16px',
    borderRadius: '8px',
    border: '1px solid #E0DCCA',
    marginBottom: '16px'
  },
  emailText: {
    fontSize: '18px',
    color: '#FF9500',
    fontWeight: '600',
    margin: 0,
    wordBreak: 'break-all',
    fontFamily: 'Menlo, Monaco, monospace'
  },
  copyButton: {
    width: '100%',
    backgroundColor: '#FF9500',
    color: '#FFFFFF',
    border: 'none',
    borderRadius: '10px',
    padding: '14px',
    fontSize: '17px',
    fontWeight: '600',
    cursor: 'pointer',
    marginBottom: '24px'
  },
  instructionText: {
    fontSize: '17px',
    color: '#666666',
    lineHeight: '1.5',
    margin: '0 0 24px 0'
  },
  divider: {
    height: '1px',
    backgroundColor: '#E0DCCA',
    margin: '24px 0'
  },
  infoText: {
    fontSize: '16px',
    color: '#333333',
    margin: '8px 0',
    lineHeight: '1.5'
  }
}
