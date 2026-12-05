import { useState } from 'react';
import {
  Badge,
  Box,
  Button,
  Card,
  Carousel,
  CloseButton,
  Image,
  MarketingLayout,
} from '@wix/design-system';

interface Offer {
  asset?: {
    creative?: {
      title?: string;
      description?: string;
      badge?: string;
      imageUrl?: string;
      actionLabel?: string;
      actionUrl?: string;
    };
  };
}

const initialOffers: Offer[] = [
  {
    asset: {
      creative: {
        title: 'Link in Bio',
        description: 'One page. All your links. Endless opportunities',
        badge: 'FREE',
        imageUrl:
          'https://static.wixstatic.com/media/54e643_9ce766fa63f64cf4ba4f3f76e9fada97~mv2.jpg',
        actionLabel: 'View',
        actionUrl: 'https://www.wix.com/app-market/josh-roberts-link-in-bio',
      },
    },
  },
  {
    asset: {
      creative: {
        title: 'My Tickets: Chat & Helpdesk',
        description: 'Live chat & helpdesk ticketing for your site',
        badge: 'Free plan available',
        imageUrl:
          'https://static.wixstatic.com/media/54e643_da447828a0d140e38c7583c44925e245~mv2.png',
        actionLabel: 'View',
        actionUrl: 'https://www.wix.com/app-market/josh-roberts-my-tickets-1',
      },
    },
  },
  {
    asset: {
      creative: {
        title: 'My Clubcard: Loyalty Rewards',
        description: 'Reward loyal customers. Inspire repeat visits',
        badge: 'Free plan available',
        imageUrl:
          'https://static.wixstatic.com/media/54e643_c928f3d988ba40deb5ff39bfb82ae2b1~mv2.jpg',
        actionLabel: 'View',
        actionUrl:
          'https://www.wix.com/app-market/josh-roberts-my-clubcard-1-1',
      },
    },
  },
];

export default function MarketingCards() {
  const [offers, setOffers] = useState(initialOffers);

  if (offers.length === 0) return null;

  return (
    <Carousel
      controlsSize="small"
      buttonSkin="standard"
      controlsStartEnd="hidden"
      controlsPosition="overlay"
      dots
      infinite={false}
      variableWidth
      slideSpacing={16}
      slidingType="reveal-one"
    >
      {offers.map((offer, index) => {
        const creative = offer.asset?.creative;

        return (
          <Box
            key={creative?.title ?? index}
            width="950px"
            boxSizing="border-box"
            paddingLeft={0.5}
          >
            <Card stretchVertically>
             
                <MarketingLayout
                  title={creative?.title}
                  size="medium"
                  description={creative?.description}
                  badge={<Badge size="small">{creative?.badge}</Badge>}
                  actions={
                    <Button
                      size="small"
                      target="_blank"
                      onClick={() => {
                        if (creative?.actionUrl) {
                          window.open(
                            creative.actionUrl,
                            '_blank',
                            'noopener,noreferrer',
                          );
                        }
                      }}
                    >
                      {creative?.actionLabel ?? 'View'}
                    </Button>
                  }
                  image={
                    <Box width="100%" align="right">
                      <Image
                        src={creative?.imageUrl}
                        width="120px"
                        height="120px"
                        transparent
                      />
                    </Box>
                  }
                />
            

              <Box position="absolute" top={0} right={0}>
                <CloseButton
                  onClick={() =>
                    setOffers((current) =>
                      current.filter((_, currentIndex) => currentIndex !== index),
                    )
                  }
                  size="large"
                  skin="dark"
                />
              </Box>
            </Card>
          </Box>
        );
      })}
    </Carousel>
  );
}