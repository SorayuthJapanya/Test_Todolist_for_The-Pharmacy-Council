import { Upload } from "lucide-react";
import { useState, type ChangeEvent } from "react";

interface DropzoneProps {
  taskPic: File | string;
  onFileSelect: (file: File | null) => void;
}

export const ImageDropzone: React.FC<DropzoneProps> = ({
  onFileSelect,
  taskPic,
}) => {
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (file) {
      setPreview(URL.createObjectURL(file));
      onFileSelect(file);
    }
  };

  return (
    <div className="flex flex-col items-start justify-start gap-2 w-full h-48 sm:h-80 sm:pr-4">
      <h2>Upload Image</h2>

      <label
        htmlFor="taskPic"
        className="w-full h-52 sm:h-70 border-2 border-dashed border-gray-400 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-secondary rounded-lg"
      >
        {preview ? (
          <img
            src={preview}
            alt="preview"
            className="w-full h-full object-cover rounded-lg"
          />
        ) : taskPic ? (
          <img
            src={
              taskPic instanceof File ? URL.createObjectURL(taskPic) : taskPic
            }
            alt="preview"
            className="w-full h-full object-cover rounded-lg"
          />
        ) : (
          <>
            <Upload className="size-6 text-gray-500" />
            <span className="text-sm text-gray-500">Drop or Select Image</span>
          </>
        )}
      </label>

      <input
        type="file"
        id="taskPic"
        hidden
        accept="image/*"
        onChange={handleFileChange}
      />
    </div>
  );
};
