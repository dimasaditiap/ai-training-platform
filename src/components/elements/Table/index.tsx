import EditIcon from "@/components/icons/EditIcon";
import EyeIcon from "@/components/icons/EyeIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import React from "react";

interface TableRow {
  [key: string]: string | number | React.ReactNode;
}

interface TableHeader {
  header: string; // Column title
  field: string; // Field name in the data
}

interface TableProps {
  header: TableHeader[]; // Array of header titles with fields
  data: TableRow[]; // Array of row data, where each row is an object
  width?: number;
  onEdit?: (rowIndex: number) => void;
  onDetail?: (rowIndex: number) => void;
  onDelete?: (rowIndex: number) => void;
  onPrint?: (rowIndex: number) => void;
  onShare?: (rowIndex: number) => void;
  onNotify?: (rowIndex: number) => void;
}

const Table: React.FC<TableProps> = ({
  header,
  data,
  width = 0,
  onEdit,
  onDetail,
  onDelete,
  onPrint,
  onShare,
  onNotify,
}) => {
  return (
    <div className={width <= 1024 ? `w-full` : "overflow-x-auto"}>
      <div className={width <= 1024 ? `w-full` : "w-[1px]"}>
        <div style={{ width: width <= 1024 ? "100%" : `${width}px` }}>
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>#</th>
                {header.map((column, index) => (
                  <th
                    key={index}
                    className={
                      column.field === "action"
                        ? "sticky right-0 w-[170px] text-center bg-white"
                        : ""
                    }
                  >
                    {column.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  <th>{rowIndex + 1}</th>
                  {header.map((column, colIndex) => (
                    <td
                      key={colIndex}
                      className={
                        column.field === "action"
                          ? "sticky right-0 text-center bg-white"
                          : ""
                      }
                    >
                      {column.field !== "action" ? (
                        row[column.field] // Menampilkan data berdasarkan field
                      ) : (
                        <div className="action-buttons">
                          {onDetail && (
                            <button
                              onClick={() => onDetail(rowIndex)}
                              className="btn btn-sm bg-[#009541] text-white"
                            >
                              <EyeIcon />
                            </button>
                          )}
                          {onEdit && (
                            <button
                              onClick={() => onEdit(rowIndex)}
                              className="btn btn-sm bg-[#02542D] text-white mx-1"
                            >
                              <EditIcon />
                            </button>
                          )}
                          {onDelete && (
                            <button
                              onClick={() => onDelete(rowIndex)}
                              className="btn btn-sm bg-red-600 text-white"
                            >
                              <TrashIcon />
                            </button>
                          )}
                          {onPrint && (
                            <button
                              onClick={() => onPrint(rowIndex)}
                              className="btn btn-sm btn-info mx-1"
                            >
                              Print
                            </button>
                          )}
                          {onShare && (
                            <button
                              onClick={() => onShare(rowIndex)}
                              className="btn btn-sm btn-warning mx-1"
                            >
                              Share
                            </button>
                          )}
                          {onNotify && (
                            <button
                              onClick={() => onNotify(rowIndex)}
                              className="btn btn-sm btn-success mx-1"
                            >
                              Notify
                            </button>
                          )}
                        </div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Table;
