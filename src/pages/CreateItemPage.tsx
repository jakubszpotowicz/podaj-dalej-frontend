import { ListingForm } from '../features/listings/ListingForm';

export default function CreateItemPage() {
    return (
        <main>
            <ListingForm
                onSubmit={async () => {
                    // TODO: Podpiąć publikację po dodaniu endpointu API.
                }}
            />
        </main>
    );
}