interface CreateTaskDateProps {
  createdAt: Date;
}

export const CreatedTaskDate: React.FC<CreateTaskDateProps> = ({
  createdAt,
}) => {
  const date = new Date(createdAt);
  const FormattedDate = date.toLocaleDateString();
  return <p className="text-xs sm:text-sm text-gray-400">Created on: {FormattedDate}</p>;
};
