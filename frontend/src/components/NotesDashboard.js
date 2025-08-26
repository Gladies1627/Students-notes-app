import React, { useState, useEffect } from 'react';

function NotesDashboard({ userEmail }) {
  const [year, setYear] = useState(1);
  const [semester, setSemester] = useState(1);
  const [notes, setNotes] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchNotes = async () => {
      setMessage('Loading...');
      try {
        const res = await fetch(`/api/notes?year=${year}&semester=${semester}`);
        const data = await res.json();
        setNotes(data);
        setMessage('');
      } catch {
        setMessage('Failed to load notes');
      }
    };
    fetchNotes();
  }, [year, semester]);

  // Full screen background with dark overlay for readability
  const pageStyle = {
    minHeight: '100vh',
    minWidth: '100vw',
    backgroundImage: "url('/admin.jpg')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    boxSizing: 'border-box',
  };

  const containerStyle = {
    backgroundColor: 'rgba(0, 0, 0, 0.75)', // dark transparent overlay
    padding: 30,
    borderRadius: 10,
    maxWidth: 700,
    width: '100%',
    color: 'white',
    boxSizing: 'border-box',
  };

  const selectStyle = {
    padding: 8,
    marginLeft: 5,
    marginRight: 20,
    fontSize: 16,
    borderRadius: 5,
    border: 'none',
  };

  const listItemStyle = {
    marginBottom: 15,
    lineHeight: 1.5,
  };

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <h2>Notes Dashboard</h2>
        <p>Logged in as: {userEmail}</p>

        <div>
          <label>
            Year:
            <select style={selectStyle} value={year} onChange={e => setYear(Number(e.target.value))}>
              {[1, 2, 3, 4].map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </label>

          <label>
            Semester:
            <select style={selectStyle} value={semester} onChange={e => setSemester(Number(e.target.value))}>
              {[1, 2].map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>

        {message && <p>{message}</p>}

        <ul style={{ paddingLeft: 0, listStyle: 'none' }}>
          {notes.map(note => (
            <li key={note._id} style={listItemStyle}>
              <strong>{note.subject}</strong> (Year {note.year}, Semester {note.semester})
              <br />
              {note.content}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default NotesDashboard;
