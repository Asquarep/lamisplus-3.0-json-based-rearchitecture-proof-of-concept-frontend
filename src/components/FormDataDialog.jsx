import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";
import api from "../api/api";

const FormDataDialog = ({ open, onClose, form }) => {
  const [values, setValues] = useState({});

  const handleChange = (field, value) => {
    setValues((prev) => ({ ...prev, [field.name]: value }));
  };

  const handleSave = async () => {
    await api.post(`/forms/${form.tableName}`, values);
    onClose();
    window.location.reload();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Add Data to {form.name}</DialogTitle>
      <DialogContent>
        {form.fields.map((field) => (
          <TextField
            key={field.name}
            label={field.name}
            fullWidth
            margin="dense"
            onChange={(e) => handleChange(field, e.target.value)}
          />
        ))}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FormDataDialog;
