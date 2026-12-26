import React, { useState, useRef } from 'react';
import { UploadCloud, File, X, CheckCircle2 } from 'lucide-react';

export const UploadZone = ({
  onFileSelect,
  accept = '.pdf,.docx,.txt',
  maxSizeMB = 10,
  label = 'Upload Document',
  hint = 'Supports PDF, DOCX, and TXT (Max 10MB)'
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const validateAndPass = (file) => {
    setError('');
    if (!file) return;

    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`File is too large. Maximum size allowed is ${maxSizeMB}MB.`);
      return;
    }

    const ext = '.' + file.name.split('.').pop().toLowerCase();
    const allowed = accept.split(',').map((s) => s.trim().toLowerCase());
    if (!allowed.includes(ext)) {
      setError(`Unsupported format (${ext}). Allowed: ${accept}`);
      return;
    }

    setSelectedFile(file);
    onFileSelect(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndPass(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndPass(e.target.files[0]);
    }
  };

  const handleClear = () => {
    setSelectedFile(null);
    setError('');
    onFileSelect(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="w-full">
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => !selectedFile && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !selectedFile) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={`relative rounded-2xl border-2 border-dashed p-7 sm:p-9 text-center transition-all cursor-pointer ${
          dragActive
            ? 'border-accent bg-accent-soft scale-[1.005]'
            : selectedFile
            ? 'border-accent bg-accent-soft'
            : 'border-line bg-paper hover:border-accent hover:bg-accent-soft'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleChange}
          className="hidden"
        />

        {selectedFile ? (
          <div className="flex items-center justify-between gap-4 max-w-md mx-auto">
            <div className="flex items-center gap-3 text-left min-w-0">
              <div className="w-11 h-11 rounded-xl bg-accent text-on-accent flex items-center justify-center flex-shrink-0">
                <File className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-ink truncate">{selectedFile.name}</p>
                <p className="text-xs text-muted flex items-center gap-1 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                  <span>{(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • Ready to analyze</span>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleClear();
              }}
              aria-label="Remove selected file"
              className="p-2 rounded-xl bg-paper border border-line hover:bg-accent hover:border-accent text-muted hover:text-on-accent transition-colors flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-surface border border-line text-accent flex items-center justify-center shadow-glass-sm">
              <UploadCloud className="w-7 h-7" />
            </div>
            <div>
              <p className="text-sm sm:text-base font-bold text-ink">{label}</p>
              <p className="text-xs text-muted mt-1">{hint}</p>
            </div>
            <span className="text-xs font-semibold px-4 py-1.5 rounded-full bg-accent-soft border border-line text-accent shadow-glass-sm">
              Browse files or drag & drop
            </span>
          </div>
        )}
      </div>

      {error && (
        <p className="mt-2.5 text-xs font-semibold text-accent text-center">
          {error}
        </p>
      )}
    </div>
  );
};
