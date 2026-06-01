"use client";

import { useState, useRef } from "react";
import IonIcon from "./IonIcon";

interface ImageUploadProps {
  onUpload: (url: string) => void;
  defaultValue?: string;
}

export default function ImageUpload({ onUpload, defaultValue }: ImageUploadProps) {
  const [preview, setPreview] = useState(defaultValue || "");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setPreview(result);
      onUpload(result);
    };
    reader.readAsDataURL(file);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="image-upload-container">
      <div
        className={`image-upload-dropzone ${isDragging ? "dragging" : ""} ${preview ? "has-preview" : ""}`}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        {preview ? (
          <div className="image-upload-preview-container">
            <img src={preview} alt="Preview" className="image-upload-preview" />
            <div className="image-upload-overlay">
              <IonIcon name="cloud-upload-outline" />
              <p>Drop to replace or click to change</p>
            </div>
          </div>
        ) : (
          <div className="image-upload-placeholder">
            <div className="upload-icon-circle">
              <IonIcon name="cloud-upload-outline" />
            </div>
            <p className="upload-title">Drag & drop product image</p>
            <p className="upload-subtitle">or click to browse from your device</p>
          </div>
        )}
        <input
          type="file"
          ref={fileInputRef}
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          style={{ display: "none" }}
          accept="image/*"
        />
      </div>
      {preview && (
        <button
          type="button"
          className="image-upload-remove"
          onClick={(e) => {
            e.stopPropagation();
            setPreview("");
            onUpload("");
          }}
        >
          Remove Image
        </button>
      )}

      <style jsx>{`
        .image-upload-container {
          margin-bottom: 20px;
        }
        .image-upload-dropzone {
          border: 2px dashed var(--border-color);
          border-radius: 12px;
          padding: 40px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          min-height: 240px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0,0,0,0.01);
          overflow: hidden;
        }
        .image-upload-dropzone:hover {
          border-color: var(--gold);
          background: rgba(184, 150, 90, 0.02);
        }
        .image-upload-dropzone.dragging {
          border-color: var(--gold);
          background: rgba(184, 150, 90, 0.1);
          transform: scale(1.02);
          box-shadow: 0 10px 30px rgba(184, 150, 90, 0.1);
        }
        .image-upload-dropzone.has-preview {
          padding: 0;
          border-style: solid;
        }
        .image-upload-preview-container {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .image-upload-preview {
          max-width: 100%;
          max-height: 300px;
          display: block;
          object-fit: contain;
        }
        .image-upload-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.4);
          color: white;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .image-upload-dropzone:hover .image-upload-overlay,
        .image-upload-dropzone.dragging .image-upload-overlay {
          opacity: 1;
        }
        .image-upload-overlay :global(ion-icon) {
          font-size: 32px;
          margin-bottom: 8px;
        }
        .image-upload-placeholder {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }
        .upload-icon-circle {
          width: 64px;
          height: 64px;
          background: rgba(184, 150, 90, 0.1);
          color: var(--gold);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          margin-bottom: 4px;
        }
        .upload-title {
          font-weight: 600;
          font-size: 16px;
          color: var(--text);
          margin: 0;
        }
        .upload-subtitle {
          font-size: 13px;
          color: var(--muted);
          margin: 0;
        }
        .image-upload-remove {
          margin-top: 12px;
          background: transparent;
          color: #e74c3c;
          border: 1px solid #e74c3c;
          padding: 8px 16px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 500;
          transition: all 0.2s;
        }
        .image-upload-remove:hover {
          background: #e74c3c;
          color: white;
        }
      `}</style>
    </div>
  );
}
