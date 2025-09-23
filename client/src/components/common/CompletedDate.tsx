interface CreateTaskDateProps {
  completedOn: Date;
}

export const CompletedOnDate: React.FC<CreateTaskDateProps> = ({
  completedOn,
}) => {
  const date = new Date(completedOn);
  const FormattedDate = date.toLocaleDateString();
  return (
    <p className="text-xs sm:text-sm text-gray-400">
      Completed on: {FormattedDate}
    </p>
  );
};
