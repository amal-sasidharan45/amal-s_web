import React, { useRef, useState } from 'react';
import '../assets/styles/Contact.scss';
import emailjs from '@emailjs/browser';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import TextField from '@mui/material/TextField';
import CircularProgress from '@mui/material/CircularProgress';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

// ─── Replace these with your actual EmailJS credentials ───────────────────────
const EMAILJS_SERVICE_ID  = process.env.REACT_APP_EMAILJS_SERVICE_ID!;
const EMAILJS_TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID!;
const EMAILJS_PUBLIC_KEY  = process.env.REACT_APP_EMAILJS_PUBLIC_KEY!;
// ──────────────────────────────────────────────────────────────────────────────

type StatusType = 'idle' | 'sending' | 'success' | 'error';

function Contact() {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const [nameError, setNameError] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<boolean>(false);
  const [messageError, setMessageError] = useState<boolean>(false);

  const [status, setStatus] = useState<StatusType>('idle');

  const form = useRef<HTMLFormElement>(null);

  const validateEmail = (value: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[+\d\s\-().]{7,15}$/;
    return emailRegex.test(value) || phoneRegex.test(value);
  };

  const sendEmail = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    const isNameEmpty = name.trim() === '';
    const isEmailInvalid = email.trim() === '' || !validateEmail(email.trim());
    const isMessageEmpty = message.trim() === '';

    setNameError(isNameEmpty);
    setEmailError(isEmailInvalid);
    setMessageError(isMessageEmpty);

    if (isNameEmpty || isEmailInvalid || isMessageEmpty) return;

    setStatus('sending');

    const templateParams = {
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    };

    emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY)
      .then(() => {
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
        setTimeout(() => setStatus('idle'), 4000);
      })
      .catch((error) => {
        console.error('EmailJS error:', error);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      });
  };

  const isSending = status === 'sending';

  return (
    <div id="contact">
      <div className="items-container">
        <div className="contact_wrapper">
          <h1>Contact Me</h1>
          <p>Got a project waiting to be realized? Let's collaborate and make it happen!</p>

          {/* ── Status Messages ── */}
          {status === 'success' && (
            <div className="status-banner status-banner--success">
              <CheckCircleOutlineIcon fontSize="small" />
              Message sent successfully! I'll get back to you soon.
            </div>
          )}

          {status === 'error' && (
            <div className="status-banner status-banner--error">
              <ErrorOutlineIcon fontSize="small" />
              Something went wrong. Please try again or email me directly.
            </div>
          )}

          <Box
            ref={form}
            component="form"
            noValidate
            autoComplete="off"
            className="contact-form"
          >
            <div className="form-flex">
              <TextField
                required
                id="contact-name"
                label="Your Name"
                placeholder="What's your name?"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (nameError && e.target.value.trim() !== '') setNameError(false);
                }}
                error={nameError}
                helperText={nameError ? 'Please enter your name' : ''}
                disabled={isSending}
              />
              <TextField
                required
                id="contact-email"
                label="Email "
                placeholder="How can I reach you?"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError && validateEmail(e.target.value.trim())) setEmailError(false);
                }}
                error={emailError}
                helperText={emailError ? 'Please enter a valid email or phone number' : ''}
                disabled={isSending}
              />
            </div>

            <TextField
              required
              id="contact-message"
              label="Message"
              placeholder="Send me any inquiries or questions"
              multiline
              rows={10}
              className="body-form"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (messageError && e.target.value.trim() !== '') setMessageError(false);
              }}
              error={messageError}
              helperText={messageError ? 'Please enter a message' : ''}
              disabled={isSending}
            />

            {/* Button uses your existing SCSS: float right, white bg, #050f0b text, hover → #5000ca */}
            <Button
              variant="contained"
              endIcon={isSending ? <CircularProgress size={18} color="inherit" /> : <SendIcon />}
              onClick={sendEmail}
              disabled={isSending}
            >
              {isSending ? 'Sending...' : 'Send'}
            </Button>
          </Box>
        </div>
      </div>
    </div>
  );
}

export default Contact;
