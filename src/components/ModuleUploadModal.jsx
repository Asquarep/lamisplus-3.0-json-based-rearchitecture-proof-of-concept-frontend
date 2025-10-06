import React, { useState } from "react";
import { Modal, Box, Button, Typography } from "@mui/material";
import api from "../api/api";

const ModuleUploadModal = ({ open, onClose, onUploaded }) => {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    await api.post("/modules/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    onUploaded();
    onClose();
    window.location.reload();
    
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          p: 3,
          bgcolor: "white",
          borderRadius: 2,
          width: 400,
          mx: "auto",
          mt: "15%",
        }}
      >
        <Typography variant="h6">Upload Module JSON</Typography>
        <input
          type="file"
          accept="application/json"
          onChange={(e) => setFile(e.target.files[0])}
        />
        {file && <Typography>{file.name}</Typography>}
        <Box sx={{ mt: 2 }}>
          <Button variant="contained" onClick={handleUpload} disabled={!file}>
            Upload
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default ModuleUploadModal;
