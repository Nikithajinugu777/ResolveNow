import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import { Box, Typography, TextField, Button, Paper, IconButton } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SendIcon from '@mui/icons-material/Send';
import Navbar from '../components/Navbar';

export default function Chat() {
  const { complaintId } = useParams();
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);

  const fetchMessages = async () => {
    try {
      const { data } = await API.get(`/chat/${complaintId}`);
      setMessages(data);
    } catch (_) {
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, [complaintId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async () => {
    if (!input.trim() || sending) return;
    setSending(true);
    try {
      await API.post('/chat/send', { complaintId, message: input.trim() });
      setInput('');
      fetchMessages();
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <Navbar />
      <Box sx={{ p: 3, maxWidth: 720, mx: 'auto', height: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <IconButton component={Link} to="/my-complaints" size="small"><ArrowBackIcon /></IconButton>
          <Typography variant="h6">Chat for complaint</Typography>
        </Box>
        <Paper elevation={0} className="card-resolve" sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
            {loading ? (
              <Typography color="text.secondary">Loading messages...</Typography>
            ) : messages.length === 0 ? (
              <Typography color="text.secondary">No messages yet. Say hello!</Typography>
            ) : (
              messages.map((m) => (
                <Box
                  key={m._id}
                  sx={{
                    display: 'flex',
                    justifyContent: m.senderId === user?.id ? 'flex-end' : 'flex-start',
                    mb: 1,
                  }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      maxWidth: '80%',
                      p: 1.5,
                      bgcolor: m.senderId === user?.id ? '#0d6efd' : '#f0f0f0',
                      color: m.senderId === user?.id ? 'white' : 'inherit',
                      borderRadius: 2,
                    }}
                  >
                    <Typography variant="caption" display="block" sx={{ opacity: 0.9 }}>{m.senderName}</Typography>
                    <Typography variant="body2">{m.message}</Typography>
                  </Paper>
                </Box>
              ))
            )}
            <div ref={bottomRef} />
          </Box>
          <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider', display: 'flex', gap: 1 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && send()}
            />
            <Button variant="contained" onClick={send} disabled={sending || !input.trim()} className="btn-resolve">
              <SendIcon />
            </Button>
          </Box>
        </Paper>
      </Box>
    </>
  );
}
