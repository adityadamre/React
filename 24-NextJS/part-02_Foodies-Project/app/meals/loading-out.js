// Not using anymore, just kept for reference, Suspense is doing our job now

import classes from './loading.module.css';

export default function MealsLoadingPage() {
    return <p className={classes.loading}>Fetching meals...</p>;
}