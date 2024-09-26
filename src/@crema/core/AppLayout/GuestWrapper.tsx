

type Props = {
    children: React.ReactNode;
  };

const GuestWrapper: React.FC<Props> = ({children}) => {
    return (
    <div>
        This is guest layouts
        {children}
    </div>
    )
}

export default GuestWrapper