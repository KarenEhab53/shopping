import React from 'react';
import Banner from '../../components/Home.components/Banner/Banner';
import CollectionsCart from '../../components/Home.components/CollectionsCart/CollectionsCart';
import NewCollections from '../../components/Home.components/NewCollections/NewCollections';
import Offers from '../../components/Home.components/Offers/Offers';
import Banner2 from '../../components/Home.components/Banner2/Banner2';
import OurtClientReviews from '../../components/Home.components/OurClientReviews/OurClientReviews';
function Home() {
  return (
    <>
      <Banner />
      <CollectionsCart />
      <NewCollections/>
      <Banner2 />
      <Offers />
      <OurtClientReviews />
    </>
  );
}

export default Home;
