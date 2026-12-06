//FileSelection.jsx
//responsible for displaying a list of files for selection.
//supports new files and existing files from the database.

import styles from "./fileSelection.module.css";

function FileSelection({ files, value, onChange }) {
  return (
    <select
      className={styles.selection}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Select file"
    >
      {files.length === 0 ? (
        <option value="">None</option>
      ) : (
        files.map((image) => (
          <option key={image.id} value={image.id}>
            {image.file ? image.file.name : image.file_name}
          </option>
        ))
      )}
    </select>
  );
}

export default FileSelection;
