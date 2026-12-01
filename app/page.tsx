import ButtonLink from '@/components/ButtonLink';
import Card from '@/components/Card';

const features = [
    {
        title: 'Private notes',
        text: 'Only you can see your notes. Create, edit and delete them anytime.',
    },
    {
        title: 'Categories',
        text: 'Group your notes by subject to find everything faster.',
    },
    {
        title: 'Movie search',
        text: 'Take a break and look up any movie right from your dashboard.',
    },
];

export default function Home() {
    return (
        <div className="py-12 sm:py-20">
            <div className="mx-auto max-w-2xl text-center">
                <span className="rounded-full bg-primary/15 px-3 py-1 text-caption font-medium text-blue-300">
                    Made for students
                </span>
                <h1 className="mt-6 text-headline font-semibold tracking-tight sm:text-display">
                    Your study notes,
                    <br />
                    <span className="text-blue-400">all in one place.</span>
                </h1>
                <p className="mt-6 text-muted">
                    Study Hub helps you save, organize and find your notes from
                    any device.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <ButtonLink href="/register" className="px-6 py-3">
                        Create free account
                    </ButtonLink>
                    <ButtonLink
                        href="/login"
                        variant="outline"
                        className="px-6 py-3"
                    >
                        I already have an account
                    </ButtonLink>
                </div>
            </div>

            <div className="mt-20 grid gap-4 sm:grid-cols-3">
                {features.map((feature) => (
                    <Card key={feature.title}>
                        <h3 className="font-medium">{feature.title}</h3>
                        <p className="mt-2 text-body text-muted">
                            {feature.text}
                        </p>
                    </Card>
                ))}
            </div>
        </div>
    );
}
