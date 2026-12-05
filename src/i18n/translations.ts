import { Language } from '../types';

export interface TranslationDictionary {
  brand: string;
  langName: string;
  nav: {
    marketplace: string;
    priceAgent: string;
    voice: string;
    orders: string;
    dashboards: string;
    signIn: string;
    register: string;
    signOut: string;
    home: string;
    connections: string;
    connectionRequests: string;
  };
  common: {
    english: string;
    hindi: string;
    hinglish: string;
    languageLabel: string;
    demoBannerTitle: string;
    demoBannerBody: string;
    quintal: string;
    perQuintal: string;
    viewAll: string;
    backToHome: string;
    submit: string;
    cancel: string;
    save: string;
    status: string;
    roleFarmer: string;
    roleBuyer: string;
    roleTransport: string;
    demoModeActive: string;
    switchRoleHint: string;
    loadingLabel: string;
    closeBtn: string;
    viewOrderBtn: string;
  };
  landing: {
    heroTitle: string;
    heroSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroVoiceCta: string;
    trustLine: string;
    rolesTitle: string;
    rolesSubtitle: string;
    farmerCardTitle: string;
    farmerCardDesc: string;
    farmerCardAction: string;
    buyerCardTitle: string;
    buyerCardDesc: string;
    buyerCardAction: string;
    transportCardTitle: string;
    transportCardDesc: string;
    transportCardAction: string;
    featuredTitle: string;
    featuredSubtitle: string;
    browseMarketplaceCta: string;
    toolsTitle: string;
    toolsSubtitle: string;
    priceToolTitle: string;
    priceToolDesc: string;
    priceToolCta: string;
    voiceToolTitle: string;
    voiceToolDesc: string;
    voiceToolCta: string;
    stepsTitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
  };
  login: {
    title: string;
    subtitle: string;
    phoneLabel: string;
    phonePlaceholder: string;
    pinLabel: string;
    pinPlaceholder: string;
    roleLabel: string;
    submitCta: string;
    quickDemoTitle: string;
    quickDemoSubtitle: string;
    noAccountText: string;
    createAccountLink: string;
    validationError: string;
  };
  register: {
    title: string;
    subtitle: string;
    step1Label: string;
    step2Label: string;
    farmerOptionDesc: string;
    buyerOptionDesc: string;
    transportOptionDesc: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    vehicleLabel: string;
    vehiclePlaceholder: string;
    createBtn: string;
    alreadyRegistered: string;
    signInLink: string;
  };
  farmerDash: {
    title: string;
    subtitle: string;
    addCropBtn: string;
    activeListingsLabel: string;
    totalQtyLabel: string;
    pendingOffersLabel: string;
    myListingsTitle: string;
    addFormTitle: string;
    cropNameLabel: string;
    varietyLabel: string;
    categoryLabel: string;
    qtyLabel: string;
    priceLabel: string;
    gradeLabel: string;
    publishBtn: string;
    offersTitle: string;
    acceptBtn: string;
    declineBtn: string;
    acceptedStatus: string;
    declinedStatus: string;
    pendingStatus: string;
    quickToolsTitle: string;
    checkPriceBtn: string;
    openVoiceBtn: string;
    sellSectionTitle: string;
    sellSectionSubtitle: string;
    leftPanelTitle: string;
    cropSearchPlaceholder: string;
    otherCropLabel: string;
    otherCropDesc: string;
    otherCropInputLabel: string;
    otherCropPlaceholder: string;
    noCropMatchText: string;
    useCustomCropBtn: string;
    rightPanelTitle: string;
    selectedCropLabel: string;
    quantityInputLabel: string;
    unitLabel: string;
    unitKg: string;
    unitQuintal: string;
    unitTonne: string;
    optionalPriceLabel: string;
    optionalPricePlaceholder: string;
    villageLabel: string;
    villagePlaceholder: string;
    districtLabel: string;
    districtPlaceholder: string;
    manualLocationNote: string;
    photoUploadLabel: string;
    photoUploadBtn: string;
    photoUploadHint: string;
    photoRemoveBtn: string;
    photoTypeError: string;
    previewTitle: string;
    openForOffersLabel: string;
    submitListingBtn: string;
    sellValidationError: string;
  };
  buyerDash: {
    title: string;
    subtitle: string;
    activeRequestsLabel: string;
    committedVolumeLabel: string;
    confirmedOrdersLabel: string;
    myOffersTitle: string;
    exploreCta: string;
    trackOrdersCta: string;
    priceGuideCta: string;
    recommendedTitle: string;
    sendInquiryBtn: string;
    noOffersTitle: string;
    noOffersDesc: string;
  };
  transportDash: {
    title: string;
    subtitle: string;
    openJobsLabel: string;
    activeTripsLabel: string;
    completedTripsLabel: string;
    availableLoadsTitle: string;
    activeDeliveriesTitle: string;
    acceptLoadBtn: string;
    markPickedUpBtn: string;
    markDeliveredBtn: string;
    pickupFrom: string;
    deliverTo: string;
    indicativeFare: string;
    loadAcceptedMsg: string;
    statusOpen: string;
    statusAccepted: string;
    statusPickedUp: string;
    statusDelivered: string;
  };
  marketplace: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    grains: string;
    pulses: string;
    oilseeds: string;
    vegetables: string;
    askingRateNote: string;
    makeOfferBtn: string;
    modalTitle: string;
    offerQtyLabel: string;
    offerPriceLabel: string;
    buyerNameLabel: string;
    submitOfferBtn: string;
    offerSentTitle: string;
    offerSentDesc: string;
    emptyTitle: string;
    emptyDesc: string;
    clearFiltersBtn: string;
  };
  priceAgent: {
    title: string;
    subtitle: string;
    disclaimerTitle: string;
    disclaimerText: string;
    selectCropLabel: string;
    selectGradeLabel: string;
    quantityLabel: string;
    calculateBtn: string;
    sampleBandLabel: string;
    estimatedTotalLabel: string;
    seasonalGuidanceLabel: string;
    qualityChecklistLabel: string;
    voiceReadoutBtn: string;
    stopReadoutBtn: string;
  };
  voiceAssistant: {
    title: string;
    subtitle: string;
    micReady: string;
    micListening: string;
    micNotSupported: string;
    tapToSpeak: string;
    stopListening: string;
    typeInsteadLabel: string;
    typePlaceholder: string;
    askBtn: string;
    samplePromptsTitle: string;
    samplePrompts: string[];
    responseTitle: string;
    speakReplyBtn: string;
    goToSuggestedBtn: string;
  };
  orders: {
    title: string;
    subtitle: string;
    disclaimerNote: string;
    selectOrderLabel: string;
    farmerLabel: string;
    buyerLabel: string;
    transportLabel: string;
    vehicleLabel: string;
    quantityLabel: string;
    agreedRateLabel: string;
    estimatedValueLabel: string;
    milestonesTitle: string;
    advanceStageBtn: string;
    completedBadgeText: string;
    paymentSummaryTitle: string;
    noOrdersTitle: string;
    noOrdersDesc: string;
    milestoneUpdatedMsg: string;
  };
  uxStates: {
    cropAddedMsg: string;
    cropFormError: string;
    offerAcceptedMsg: string;
    offerDeclinedMsg: string;
    noListingsTitle: string;
    noListingsDesc: string;
    noOffersTitle: string;
    noOffersDesc: string;
    transportUpdatedMsg: string;
    noAssignedTrips: string;
    viewMarketBtn: string;
    viewOrderBtn: string;
    offerQtyError: string;
    offerPriceError: string;
    pinError: string;
    priceQtyError: string;
    voiceEmptyError: string;
    speechUnsupportedNote: string;
    calculatingText: string;
    prefillDraftBanner: string;
  };
  chatbot: {
    name: string;
    subtitle: string;
    openBtnLabel: string;
    minimizeLabel: string;
    closeLabel: string;
    clearLabel: string;
    micStartLabel: string;
    micStopLabel: string;
    speakOnLabel: string;
    speakOffLabel: string;
    replayLabel: string;
    inputPlaceholder: string;
    sendLabel: string;
    thinkingText: string;
    micUnavailableText: string;
    voiceUnsupportedText: string;
    roleContextVisitor: string;
    roleContextFarmer: string;
    roleContextBuyer: string;
    roleContextTransport: string;
    welcomeVisitor: string;
    welcomeFarmer: string;
    welcomeBuyer: string;
    welcomeTransport: string;
    suggestedLabel: string;
    suggestedQuestions: string[];
    confirmPrefillBtn: string;
    confirmNavigateBtn: string;
    confirmationNote: string;
    offlineErrorTitle: string;
    offlineErrorBody: string;
    retryBtn: string;
    quickLinksLabel: string;
  };
  buyerFarmerChat: {
    chatsBtn: string;
    drawerTitle: string;
    drawerSubtitle: string;
    requestChatBtn: string;
    statusPendingBtn: string;
    statusAcceptedBtn: string;
    statusRejectedBtn: string;
    ownListingBtn: string;
    statusPendingLabel: string;
    statusAcceptedLabel: string;
    statusRejectedLabel: string;
    rejectedNotice: string;
    farmerSectionTitle: string;
    farmerSectionSubtitle: string;
    incomingRequestsTitle: string;
    conversationsTitle: string;
    noIncomingRequests: string;
    noConversations: string;
    acceptChatBtn: string;
    rejectChatBtn: string;
    openChatBtn: string;
    unreadLabel: string;
    backToListBtn: string;
    liveModeBadge: string;
    demoModeBadge: string;
    liveModeNote: string;
    demoModeNote: string;
    googleSignInBtn: string;
    googleSignedInAs: string;
    signOutFirebaseBtn: string;
    privacyNotice: string;
    messagePlaceholder: string;
    sendMsgBtn: string;
    noMessagesYet: string;
    topicsTitle: string;
    topicPrice: string;
    topicQuantity: string;
    topicQuality: string;
    topicTransport: string;
    topicDeliveryDate: string;
    topicPaymentTerms: string;
    dealPanelTitle: string;
    dealPanelSubtitle: string;
    toggleDealBtn: string;
    fieldPrice: string;
    fieldQuantity: string;
    fieldQuality: string;
    fieldTransport: string;
    fieldDeliveryDate: string;
    fieldPaymentTerms: string;
    proposeTermsBtn: string;
    updateTermsBtn: string;
    confirmTermsBtn: string;
    buyerConfirmedLabel: string;
    farmerConfirmedLabel: string;
    waitingBuyerConfirm: string;
    waitingFarmerConfirm: string;
    bothConfirmedNote: string;
    createOrderBtn: string;
    orderCreatedBanner: string;
    viewCreatedOrderBtn: string;
    noAutoOrderNote: string;
    requestSentBanner: string;
    duplicateRequestNote: string;
    dealValidationError: string;
  };
  connections: {
    pageTitle: string;
    pageSubtitle: string;
    requestsPageTitle: string;
    requestsPageSubtitle: string;
    connectBtn: string;
    requestSentBtn: string;
    acceptRejectLabel: string;
    acceptBtn: string;
    rejectBtn: string;
    connectedBtn: string;
    declinedBtn: string;
    messageBtn: string;
    removeBtn: string;
    confirmRemoveBtn: string;
    cancelRemoveBtn: string;
    incomingTitle: string;
    sentTitle: string;
    myConnectionsTitle: string;
    discoverTitle: string;
    discoverSubtitle: string;
    filterAll: string;
    filterFarmers: string;
    filterBuyers: string;
    filterTransport: string;
    noConnectionsTitle: string;
    noConnectionsDesc: string;
    noIncomingTitle: string;
    noIncomingDesc: string;
    noSentTitle: string;
    noSentDesc: string;
    notificationsTitle: string;
    noNotifications: string;
    markAllReadBtn: string;
    notifReqSuffix: string;
    notifAccSuffix: string;
    liveCloudBadge: string;
    demoPreviewBadge: string;
    liveCloudNote: string;
    demoPreviewNote: string;
    googleSignInRequired: string;
    selfConnectBlocked: string;
    duplicateBlocked: string;
    requestSentSuccess: string;
    acceptedSuccess: string;
    rejectedSuccess: string;
    removedSuccess: string;
    simulateIncomingBtn: string;
    simulateIncomingDesc: string;
    directChatLabel: string;
    directChatSubtitle: string;
    removedChatBlocked: string;
    viewRequestsBtn: string;
    viewConnectionsBtn: string;
  };
  footer: {
    tagline: string;
    disclaimer: string;
    linksTitle: string;
    rolesTitle: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    brand: 'FasalDeal',
    langName: 'English',
    nav: {
      marketplace: 'Marketplace',
      priceAgent: 'Price Agent',
      voice: 'Voice Help',
      orders: 'Orders',
      dashboards: 'Dashboards',
      signIn: 'Sign In',
      register: 'Register',
      signOut: 'Sign Out',
      home: 'Home',
      connections: 'Connections',
      connectionRequests: 'Requests',
    },
    common: {
      english: 'English',
      hindi: 'हिन्दी',
      hinglish: 'Hinglish',
      languageLabel: 'Language',
      demoBannerTitle: 'Interactive Frontend Demonstration',
      demoBannerBody:
        'Sample crops, illustrative reference prices, and milestone tracking are shown for preview. No live mandi prices, real payments, or live GPS are active.',
      quintal: 'Quintal',
      perQuintal: '/ quintal',
      viewAll: 'View All',
      backToHome: 'Back to Home',
      submit: 'Submit',
      cancel: 'Cancel',
      save: 'Save',
      status: 'Status',
      roleFarmer: 'Farmer (Seller)',
      roleBuyer: 'Buyer (Trader)',
      roleTransport: 'Transport Partner',
      demoModeActive: 'Signed in as',
      switchRoleHint: 'Switch Role',
      loadingLabel: 'Loading...',
      closeBtn: 'Done & Close',
      viewOrderBtn: 'Track Order',
    },
    landing: {
      heroTitle: 'Direct harvest trade for farmers, buyers, and rural transport.',
      heroSubtitle:
        'List crops in seconds, explore illustrative price guidance, coordinate pickup trucks, and track order milestones in English, Hindi, or Hinglish.',
      heroPrimaryCta: 'Register Your Role',
      heroSecondaryCta: 'Browse Crop Market',
      heroVoiceCta: 'Open Voice Assistant',
      trustLine: 'Designed for first-time smartphone users · Large touch buttons · Multilingual voice help',
      rolesTitle: 'Three connected roles on one platform',
      rolesSubtitle: 'Choose your workspace to preview how FasalDeal coordinates the harvest supply chain.',
      farmerCardTitle: 'Farmers (Sellers)',
      farmerCardDesc: 'Post harvest lots with quantity and grade, review buyer offers, and check sample price ranges.',
      farmerCardAction: 'Open Farmer Dashboard',
      buyerCardTitle: 'Buyers (Traders)',
      buyerCardDesc: 'Search verified farm lots by district and grade, submit direct offers, and arrange pickup.',
      buyerCardAction: 'Open Buyer Dashboard',
      transportCardTitle: 'Transport Partners',
      transportCardDesc: 'Accept village-to-mandi pickup requests, view load weights, and update delivery milestones.',
      transportCardAction: 'Open Transport Dashboard',
      featuredTitle: 'Featured demonstration crop lots',
      featuredSubtitle: 'Illustrative harvest listings showing farmer location, grade, and asking rate.',
      browseMarketplaceCta: 'Open Full Marketplace',
      toolsTitle: 'Built-in guidance for smarter decisions',
      toolsSubtitle: 'Simple tools designed to reduce guesswork before you agree on a deal.',
      priceToolTitle: 'AI Market Price Agent',
      priceToolDesc: 'Compare crop grade, quantity, and illustrative reference bands before quoting a price.',
      priceToolCta: 'Try Price Agent',
      voiceToolTitle: 'Multilingual Voice Assistant',
      voiceToolDesc: 'Speak or tap simple questions in English, Hindi, or Hinglish to get instant spoken help.',
      voiceToolCta: 'Start Voice Help',
      stepsTitle: 'How a FasalDeal order moves',
      step1Title: '01. List or Select Crop',
      step1Desc: 'Farmers publish harvest quantity and quality grade. Buyers submit a direct rate offer.',
      step2Title: '02. Confirm Deal & Transport',
      step2Desc: 'Once both parties agree, a nearby transport partner accepts the pickup schedule.',
      step3Title: '03. Track Clear Milestones',
      step3Desc: 'Everyone sees simple step-by-step updates from farm loading to warehouse delivery.',
    },
    login: {
      title: 'Sign in to FasalDeal',
      subtitle: 'Enter your mobile number or choose a quick demonstration account below.',
      phoneLabel: 'Mobile Number',
      phonePlaceholder: 'e.g. 98765 43210',
      pinLabel: '4-Digit PIN',
      pinPlaceholder: 'e.g. 1234',
      roleLabel: 'Select Your Role',
      submitCta: 'Sign In to Dashboard',
      quickDemoTitle: 'Quick Demo Access (1-Tap)',
      quickDemoSubtitle: 'Explore any dashboard immediately with sample demonstration data.',
      noAccountText: 'New to FasalDeal?',
      createAccountLink: 'Create Account with Role',
      validationError: 'Please enter a valid 10-digit mobile number.',
    },
    register: {
      title: 'Create your FasalDeal account',
      subtitle: 'Step 1: Choose how you work with crops. Step 2: Enter basic details.',
      step1Label: 'Choose Your Role',
      step2Label: 'Your Details',
      farmerOptionDesc: 'I grow crops and want to sell directly to buyers.',
      buyerOptionDesc: 'I buy grains, oilseeds, or vegetables in bulk.',
      transportOptionDesc: 'I own or drive a pickup van, tractor trolley, or truck.',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g. Rajesh Patel',
      phoneLabel: 'Mobile Number',
      phonePlaceholder: 'e.g. 98765 43210',
      locationLabel: 'Village / Town & District',
      locationPlaceholder: 'e.g. Karnal, Haryana',
      vehicleLabel: 'Vehicle Type & Capacity',
      vehiclePlaceholder: 'e.g. Tata Ace · 15 Quintal',
      createBtn: 'Complete Registration',
      alreadyRegistered: 'Already have an account?',
      signInLink: 'Sign In',
    },
    farmerDash: {
      title: 'Farmer Dashboard',
      subtitle: 'Manage your harvest listings, check buyer offers, and add new crops easily.',
      addCropBtn: 'Add New Crop',
      activeListingsLabel: 'Active Lots',
      totalQtyLabel: 'Listed Quantity',
      pendingOffersLabel: 'Pending Offers',
      myListingsTitle: 'My Harvest Listings',
      addFormTitle: 'Post a New Crop Lot',
      cropNameLabel: 'Crop Name',
      varietyLabel: 'Variety',
      categoryLabel: 'Category',
      qtyLabel: 'Quantity (Quintals)',
      priceLabel: 'Asking Price (INR / Quintal)',
      gradeLabel: 'Quality Grade',
      publishBtn: 'Publish Crop Listing',
      offersTitle: 'Buyer Offers Received',
      acceptBtn: 'Accept Offer',
      declineBtn: 'Decline',
      acceptedStatus: 'Accepted',
      declinedStatus: 'Declined',
      pendingStatus: 'Needs Review',
      quickToolsTitle: 'Helpful Tools for Farmers',
      checkPriceBtn: 'Check Price Reference',
      openVoiceBtn: 'Ask Voice Assistant',
      sellSectionTitle: 'Sell My Crops',
      sellSectionSubtitle: 'Tap a crop on the left, enter simple details on the right, check preview, and submit.',
      leftPanelTitle: '1. Choose Your Crop',
      cropSearchPlaceholder: 'Search crop (Wheat, Rice, Potato, Onion...)',
      otherCropLabel: 'Other Crop',
      otherCropDesc: 'Tap here to type any crop name',
      otherCropInputLabel: 'Type Crop Name',
      otherCropPlaceholder: 'e.g. Sugarcane, Garlic, Bajra...',
      noCropMatchText: 'No matching popular crop found.',
      useCustomCropBtn: 'Use as Other Crop',
      rightPanelTitle: '2. Crop Details & Preview',
      selectedCropLabel: 'Selected Crop',
      quantityInputLabel: 'Quantity',
      unitLabel: 'Unit',
      unitKg: 'kg',
      unitQuintal: 'Quintal',
      unitTonne: 'Tonne',
      optionalPriceLabel: 'Expected Selling Price (₹ / Quintal · Optional)',
      optionalPricePlaceholder: 'Optional · e.g. 2450 (or leave blank)',
      villageLabel: 'Village / Town',
      villagePlaceholder: 'e.g. Taraori',
      districtLabel: 'District',
      districtPlaceholder: 'e.g. Karnal',
      manualLocationNote: 'Enter manually — no GPS or location permission needed.',
      photoUploadLabel: 'Crop Photo (Optional)',
      photoUploadBtn: 'Upload Crop Photo',
      photoUploadHint: 'JPG, PNG or WebP up to 5 MB',
      photoRemoveBtn: 'Remove Photo',
      photoTypeError: 'Please choose a valid image file (JPG, PNG, or WebP) under 5 MB.',
      previewTitle: 'Simple Preview Before Publishing',
      openForOffersLabel: 'Open to Buyer Offers',
      submitListingBtn: 'Submit Listing',
      sellValidationError: 'Please enter a crop name, quantity greater than 0, and your village or district.',
    },
    buyerDash: {
      title: 'Buyer & Trader Dashboard',
      subtitle: 'Review your submitted crop inquiries, confirmed lots, and fresh farmer listings.',
      activeRequestsLabel: 'Submitted Offers',
      committedVolumeLabel: 'Requested Volume',
      confirmedOrdersLabel: 'Active Orders',
      myOffersTitle: 'Your Recent Offers',
      exploreCta: 'Browse Marketplace',
      trackOrdersCta: 'Track Orders',
      priceGuideCta: 'Open Price Agent',
      recommendedTitle: 'Available Farm Lots',
      sendInquiryBtn: 'Make Offer',
      noOffersTitle: 'No buyer offers sent yet',
      noOffersDesc: 'Browse the crop marketplace to send your first offer directly to a farmer.',
    },
    transportDash: {
      title: 'Transport Partner Dashboard',
      subtitle: 'Pick up confirmed farm loads and update clear delivery milestones.',
      openJobsLabel: 'Open Pickup Requests',
      activeTripsLabel: 'Active Deliveries',
      completedTripsLabel: 'Completed Trips',
      availableLoadsTitle: 'Available Farm Pickup Loads',
      activeDeliveriesTitle: 'My Assigned Trips',
      acceptLoadBtn: 'Accept Load',
      markPickedUpBtn: 'Mark Picked Up',
      markDeliveredBtn: 'Mark Delivered',
      pickupFrom: 'Pickup',
      deliverTo: 'Deliver to',
      indicativeFare: 'Indicative Fare',
      loadAcceptedMsg: 'Load accepted into My Assigned Trips.',
      statusOpen: 'Open Request',
      statusAccepted: 'Scheduled',
      statusPickedUp: 'In Transit',
      statusDelivered: 'Delivered',
    },
    marketplace: {
      title: 'Crop Marketplace',
      subtitle: 'Direct demonstration lots from verified farmer profiles. Tap any crop to submit an offer.',
      searchPlaceholder: 'Search wheat, rice, district, or farmer...',
      allCategories: 'All Crops',
      grains: 'Grains',
      pulses: 'Pulses',
      oilseeds: 'Oilseeds',
      vegetables: 'Vegetables',
      askingRateNote: 'Illustrative asking rate',
      makeOfferBtn: 'Send Offer',
      modalTitle: 'Send Offer to Farmer',
      offerQtyLabel: 'Quantity Needed (Quintals)',
      offerPriceLabel: 'Your Offer Rate (INR / Quintal)',
      buyerNameLabel: 'Your Name / Firm',
      submitOfferBtn: 'Send Deal Request',
      offerSentTitle: 'Offer Recorded (Demo)',
      offerSentDesc: 'Your demonstration offer is now visible in both Farmer and Buyer dashboards.',
      emptyTitle: 'No matching crops found',
      emptyDesc: 'Try clearing your search or choosing another crop category.',
      clearFiltersBtn: 'Show All Crops',
    },
    priceAgent: {
      title: 'AI Market Price Agent',
      subtitle: 'Get structured crop pricing guidance, quality checks, and selling tips.',
      disclaimerTitle: 'Demonstration Reference Only — Not Live Mandi Feed',
      disclaimerText:
        'Figures below are illustrative educational sample bands for frontend preview. Do not treat them as live government mandi or exchange rates.',
      selectCropLabel: '1. Choose Crop',
      selectGradeLabel: '2. Choose Quality Grade',
      quantityLabel: '3. Enter Quantity (Quintals)',
      calculateBtn: 'Generate Guidance',
      sampleBandLabel: 'Illustrative Sample Price Band',
      estimatedTotalLabel: 'Illustrative Lot Value Range',
      seasonalGuidanceLabel: 'Seasonal & Storage Guidance',
      qualityChecklistLabel: 'Before You Quote — Quality Checklist',
      voiceReadoutBtn: 'Listen in Voice',
      stopReadoutBtn: 'Stop Audio',
    },
    voiceAssistant: {
      title: 'Voice Assistant',
      subtitle: 'Speak or tap a common question. Designed for effortless hands-free help.',
      micReady: 'Tap the large green button and speak your question.',
      micListening: 'Listening... speak clearly now.',
      micNotSupported: 'Browser voice input is unavailable here. Tap any sample question or type below.',
      tapToSpeak: 'Tap to Speak',
      stopListening: 'Stop Listening',
      typeInsteadLabel: 'Or type your question',
      typePlaceholder: 'Ask about wheat price, selling crops, transport, or order tracking...',
      askBtn: 'Ask Assistant',
      samplePromptsTitle: 'Tap a quick question',
      samplePrompts: [
        'How do I list my wheat crop?',
        'What is the sample price guide for mustard?',
        'How do I book a transport truck?',
        'Where can I check my order status?',
      ],
      responseTitle: 'Assistant Reply',
      speakReplyBtn: 'Read Aloud',
      goToSuggestedBtn: 'Open Suggested Page',
    },
    orders: {
      title: 'Order Milestone Tracking',
      subtitle: 'Clear step-by-step confirmation from farm pickup to buyer delivery.',
      disclaimerNote:
        'Demonstration milestone log only. Live GPS map tracking and real payment processing are intentionally omitted in this frontend preview.',
      selectOrderLabel: 'Select Order',
      farmerLabel: 'Farmer (Seller)',
      buyerLabel: 'Buyer (Trader)',
      transportLabel: 'Transport Partner',
      vehicleLabel: 'Vehicle',
      quantityLabel: 'Quantity',
      agreedRateLabel: 'Agreed Demo Rate',
      estimatedValueLabel: 'Indicative Deal Value',
      milestonesTitle: 'Delivery Milestones',
      advanceStageBtn: 'Simulate Next Milestone',
      completedBadgeText: 'All Milestones Completed',
      paymentSummaryTitle: 'Settlement Reference',
      noOrdersTitle: 'No active orders yet',
      noOrdersDesc: 'Confirm a crop deal from the Marketplace or Farmer Dashboard to track milestones here.',
      milestoneUpdatedMsg: 'Order milestone updated (Demo).',
    },
    uxStates: {
      cropAddedMsg: 'Your crop lot is now listed in the Marketplace.',
      cropFormError: 'Please enter crop name, valid quantity, and asking rate.',
      offerAcceptedMsg: 'Offer accepted and added to Order Tracking.',
      offerDeclinedMsg: 'Buyer offer declined.',
      noListingsTitle: 'No crops listed yet',
      noListingsDesc: 'Tap "Add New Crop" above to post your first harvest lot.',
      noOffersTitle: 'No buyer offers yet',
      noOffersDesc: 'Buyer offers for your listed crops will appear here.',
      transportUpdatedMsg: 'Trip status updated.',
      noAssignedTrips: 'No assigned trips yet. Accept an open farm pickup load on the left.',
      viewMarketBtn: 'Open Marketplace',
      viewOrderBtn: 'Track Order',
      offerQtyError: 'Enter a valid quantity within available stock.',
      offerPriceError: 'Enter a valid offer price per quintal.',
      pinError: 'Please enter a 4-digit PIN (or tap Quick Demo Access).',
      priceQtyError: 'Please enter a quantity of 1 quintal or more.',
      voiceEmptyError: 'Please speak or type a question first.',
      speechUnsupportedNote: 'Audio playback is not available in this browser, please read the reply below.',
      calculatingText: 'Preparing price guidance...',
      prefillDraftBanner: 'Draft filled by FasalDeal Assistant. Please review the details and tap "Publish Crop Listing" to confirm.',
    },
    chatbot: {
      name: 'FasalDeal Assistant',
      subtitle: 'Simple help in English, Hindi & Hinglish',
      openBtnLabel: 'FasalDeal Assistant',
      minimizeLabel: 'Minimize chat',
      closeLabel: 'Close chat',
      clearLabel: 'New chat',
      micStartLabel: 'Speak question',
      micStopLabel: 'Stop listening',
      speakOnLabel: 'Voice replies on',
      speakOffLabel: 'Voice replies off',
      replayLabel: 'Listen',
      inputPlaceholder: 'Ask about selling crops, mandi rates, buyers, or orders...',
      sendLabel: 'Send',
      thinkingText: 'FasalDeal Assistant is checking...',
      micUnavailableText: 'Microphone is unavailable here. You can type your question below anytime.',
      voiceUnsupportedText: 'Voice playback is not supported in this browser.',
      roleContextVisitor: 'Visitor Guide',
      roleContextFarmer: 'Farmer Help',
      roleContextBuyer: 'Buyer Help',
      roleContextTransport: 'Transport Help',
      welcomeVisitor: 'Namaste! I am FasalDeal Assistant. FasalDeal connects farmers, buyers, and transport partners on one easy platform. How can I help you today?',
      welcomeFarmer: 'Namaste! I can help you list crops, understand buyer offers, and check market price info. Ask me anything.',
      welcomeBuyer: 'Hello! I can help you search available farm lots, compare listings, and track your orders.',
      welcomeTransport: 'Hello! I can help you understand farm pickup requests, fare details, and delivery updates.',
      suggestedLabel: 'Try asking:',
      suggestedQuestions: [
        'How can I sell my crops?',
        "What is today's market price of potatoes?",
        'How can I find buyers?',
        'How can I track my order?',
        'How can I register as a transport partner?',
      ],
      confirmPrefillBtn: 'Review & Confirm in Crop Form',
      confirmNavigateBtn: 'Open Recommended Page',
      confirmationNote: 'Nothing is published or paid automatically — you confirm on the page.',
      offlineErrorTitle: 'Unable to reach AI assistant right now',
      offlineErrorBody: 'Your text chat is safe. Check your connection or use these quick pages directly:',
      retryBtn: 'Try Again',
      quickLinksLabel: 'Quick pages:',
    },
    buyerFarmerChat: {
      chatsBtn: 'Chats',
      drawerTitle: 'Buyer – Farmer Chats',
      drawerSubtitle: 'Private deal discussions between buyer and farmer.',
      requestChatBtn: 'Request Chat',
      statusPendingBtn: 'Chat Pending',
      statusAcceptedBtn: 'Open Chat',
      statusRejectedBtn: 'Request Declined',
      ownListingBtn: 'Your Listing',
      statusPendingLabel: 'Pending',
      statusAcceptedLabel: 'Accepted',
      statusRejectedLabel: 'Rejected',
      rejectedNotice: 'The farmer declined this chat request.',
      farmerSectionTitle: 'Chat Requests & Buyer Chats',
      farmerSectionSubtitle: 'Review buyer chat requests and open accepted private chats.',
      incomingRequestsTitle: 'Incoming Chat Requests',
      conversationsTitle: 'Chats',
      noIncomingRequests: 'No pending chat requests from buyers right now.',
      noConversations: 'No chat conversations yet. Buyers can tap "Request Chat" on any crop lot.',
      acceptChatBtn: 'Accept',
      rejectChatBtn: 'Reject',
      openChatBtn: 'Open Chat',
      unreadLabel: 'unread',
      backToListBtn: 'All Chats',
      liveModeBadge: 'Live Cloud Chat',
      demoModeBadge: 'Local Session Preview',
      liveModeNote: 'Real-time private chat saved in Firebase and restricted to buyer & farmer.',
      demoModeNote: 'Local session demo preview for sample crops (not saved across devices). Sign in with Google for live Firebase chat.',
      googleSignInBtn: 'Sign in with Google for Live Chat',
      googleSignedInAs: 'Cloud Account:',
      signOutFirebaseBtn: 'Sign out Google',
      privacyNotice: 'Private phone & email stay hidden — discuss deal terms safely here.',
      messagePlaceholder: 'Type message about price, quality, or pickup...',
      sendMsgBtn: 'Send',
      noMessagesYet: 'Chat accepted! Tap a topic below or write a message to start discussing the deal.',
      topicsTitle: 'Discuss Deal Topics (Tap to insert)',
      topicPrice: 'Crop Price',
      topicQuantity: 'Quantity',
      topicQuality: 'Crop Quality',
      topicTransport: 'Transport',
      topicDeliveryDate: 'Delivery Date',
      topicPaymentTerms: 'Payment Terms',
      dealPanelTitle: 'Deal Terms Agreement',
      dealPanelSubtitle: 'No order is created while chatting. Both buyer and farmer must confirm below.',
      toggleDealBtn: 'Deal Terms',
      fieldPrice: 'Agreed Price (₹ / Quintal)',
      fieldQuantity: 'Quantity (Quintals)',
      fieldQuality: 'Crop Quality Grade',
      fieldTransport: 'Transport Arrangement',
      fieldDeliveryDate: 'Delivery Date',
      fieldPaymentTerms: 'Payment Terms',
      proposeTermsBtn: 'Share Deal Terms',
      updateTermsBtn: 'Update Terms',
      confirmTermsBtn: 'Confirm Agreed Terms',
      buyerConfirmedLabel: 'Buyer Confirmed',
      farmerConfirmedLabel: 'Farmer Confirmed',
      waitingBuyerConfirm: 'Waiting for Buyer Confirmation',
      waitingFarmerConfirm: 'Waiting for Farmer Confirmation',
      bothConfirmedNote: 'Both Buyer and Farmer confirmed! Review and tap below to create the order.',
      createOrderBtn: 'Create Confirmed Order',
      orderCreatedBanner: 'Confirmed order created from agreed chat terms.',
      viewCreatedOrderBtn: 'Track Order',
      noAutoOrderNote: 'Orders are created only after both parties review and confirm.',
      requestSentBanner: 'Chat request sent to farmer. Wait for farmer acceptance.',
      duplicateRequestNote: 'A chat request for this crop lot already exists.',
      dealValidationError: 'Please enter valid price, quantity, transport, delivery date, and payment terms.',
    },
    connections: {
      pageTitle: 'My Connections',
      pageSubtitle: 'Farmers, buyers, and transport partners in your trusted FasalDeal network.',
      requestsPageTitle: 'Connection Requests',
      requestsPageSubtitle: 'Manage incoming invitations and track sent connection requests.',
      connectBtn: 'Connect',
      requestSentBtn: 'Request Sent',
      acceptRejectLabel: 'Accept / Reject',
      acceptBtn: 'Accept',
      rejectBtn: 'Reject',
      connectedBtn: 'Connected',
      declinedBtn: 'Declined',
      messageBtn: 'Message',
      removeBtn: 'Remove',
      confirmRemoveBtn: 'Confirm Remove',
      cancelRemoveBtn: 'Keep',
      incomingTitle: 'Incoming Requests',
      sentTitle: 'Sent Requests',
      myConnectionsTitle: 'Accepted Connections',
      discoverTitle: 'Discover Farmers, Buyers & Transport Partners',
      discoverSubtitle: 'Connect with verified profiles across the agricultural supply chain.',
      filterAll: 'All Roles',
      filterFarmers: 'Farmers',
      filterBuyers: 'Buyers',
      filterTransport: 'Transport Partners',
      noConnectionsTitle: 'No connections yet',
      noConnectionsDesc: 'Tap "Connect" on any farmer, buyer, or transport partner profile below or in the Marketplace.',
      noIncomingTitle: 'No incoming connection requests',
      noIncomingDesc: 'When another farmer, buyer, or transport partner sends you a request, it will appear here.',
      noSentTitle: 'No sent requests',
      noSentDesc: 'Requests you send to other profiles will show their status here.',
      notificationsTitle: 'Notifications',
      noNotifications: 'No notifications right now.',
      markAllReadBtn: 'Mark all read',
      notifReqSuffix: 'sent you a connection request.',
      notifAccSuffix: 'accepted your connection request.',
      liveCloudBadge: 'Live Cloud Sync',
      demoPreviewBadge: 'Demo Preview',
      liveCloudNote: 'Connected users are stored in Firebase and private messaging is enforced by backend rules.',
      demoPreviewNote: 'Sample profiles use local session preview. Sign in with Google to connect with real cloud users across devices.',
      googleSignInRequired: 'Sign in with Google to send live cloud connection requests.',
      selfConnectBlocked: 'You cannot send a connection request to yourself.',
      duplicateBlocked: 'A connection or pending request already exists with this user.',
      requestSentSuccess: 'Connection request sent.',
      acceptedSuccess: 'Connection accepted! You can now message privately.',
      rejectedSuccess: 'Connection request rejected.',
      removedSuccess: 'Connection removed and private chat access revoked.',
      simulateIncomingBtn: 'Demo Preview: Receive Sample Request',
      simulateIncomingDesc: 'Testing in single-browser demo mode? Tap to preview how an incoming notification & Accept/Reject flow works.',
      directChatLabel: 'Connected Network Chat',
      directChatSubtitle: 'Private conversation restricted to connected users.',
      removedChatBlocked: 'This connection was removed, so connection-only chat is locked.',
      viewRequestsBtn: 'Connection Requests',
      viewConnectionsBtn: 'My Connections',
    },
    footer: {
      tagline: 'Simple agricultural commerce connecting rural India.',
      disclaimer:
        'Frontend preview using demonstration data. Illustrative rates only — no live mandi prices, no real payments, and no GPS tracking.',
      linksTitle: 'Platform Pages',
      rolesTitle: 'Role Workspaces',
    },
  },
  hi: {
    brand: 'FasalDeal',
    langName: 'हिन्दी',
    nav: {
      marketplace: 'मंडी बाज़ार',
      priceAgent: 'भाव सलाहकार',
      voice: 'आवाज़ सहायता',
      orders: 'ऑर्डर ट्रैक',
      dashboards: 'डैशबोर्ड',
      signIn: 'लॉगिन',
      register: 'रजिस्टर',
      signOut: 'लॉगआउट',
      home: 'होम',
      connections: 'मेरे संपर्क',
      connectionRequests: 'कनेक्शन अनुरोध',
    },
    common: {
      english: 'English',
      hindi: 'हिन्दी',
      hinglish: 'Hinglish',
      languageLabel: 'भाषा',
      demoBannerTitle: 'इंटरैक्टिव डेमो फ्रंटएंड',
      demoBannerBody:
        'यह केवल एक डेमो प्रीव्यू है। इसमें लाइव मंडी भाव, असली भुगतान या लाइव जीपीएस ट्रैकिंग नहीं है।',
      quintal: 'क्विंटल',
      perQuintal: '/ क्विंटल',
      viewAll: 'सभी देखें',
      backToHome: 'होम पर लौटें',
      submit: 'जमा करें',
      cancel: 'रद्द करें',
      save: 'सहेजें',
      status: 'स्थिति',
      roleFarmer: 'किसान (विक्रेता)',
      roleBuyer: 'खरीदार (व्यापारी)',
      roleTransport: 'ट्रांसपोर्ट पार्टनर',
      demoModeActive: 'लॉगिन भूमिका:',
      switchRoleHint: 'भूमिका बदलें',
      loadingLabel: 'लोड हो रहा है...',
      closeBtn: 'बंद करें',
      viewOrderBtn: 'ऑर्डर देखें',
    },
    landing: {
      heroTitle: 'किसानों, खरीदारों और ट्रांसपोर्ट के लिए सीधा फसल व्यापार।',
      heroSubtitle:
        'कुछ सेकंड में अपनी फसल की जानकारी डालें, सैंपल भाव मार्गदर्शन देखें, पिकअप गाड़ी बुक करें और आसान चरणों में ऑर्डर ट्रैक करें।',
      heroPrimaryCta: 'अपना खाता बनाएं',
      heroSecondaryCta: 'फसल बाज़ार देखें',
      heroVoiceCta: 'आवाज़ से मदद लें',
      trustLine: 'पहली बार स्मार्टफोन चलाने वाले किसानों के लिए आसान · बड़े बटन · हिंदी आवाज़ सहायता',
      rolesTitle: 'एक मंच पर तीन जुड़ी भूमिकाएँ',
      rolesSubtitle: 'FasalDeal कैसे काम करता है यह देखने के लिए अपनी भूमिका चुनें।',
      farmerCardTitle: 'किसान (विक्रेता)',
      farmerCardDesc: 'मात्रा और ग्रेड के साथ फसल जोड़ें, खरीदारों के ऑफर देखें और अनुमानित भाव जानकारी पाएं।',
      farmerCardAction: 'किसान डैशबोर्ड खोलें',
      buyerCardTitle: 'खरीदार (व्यापारी)',
      buyerCardDesc: 'जिले और गुणवत्ता के अनुसार फसल खोजें, सीधा ऑफर भेजें और ट्रांसपोर्ट तय करें।',
      buyerCardAction: 'खरीदार डैशबोर्ड खोलें',
      transportCardTitle: 'ट्रांसपोर्ट पार्टनर',
      transportCardDesc: 'गांव से मंडी तक लोड स्वीकार करें, वजन देखें और डिलीवरी के चरण अपडेट करें।',
      transportCardAction: 'ट्रांसपोर्ट डैशबोर्ड खोलें',
      featuredTitle: 'प्रमुख डेमो फसल सूची',
      featuredSubtitle: 'किसान का स्थान, गुणवत्ता ग्रेड और संभावित दर दिखाने वाले उदाहरण।',
      browseMarketplaceCta: 'पूरा फसल बाज़ार खोलें',
      toolsTitle: 'सही निर्णय के लिए सरल उपकरण',
      toolsSubtitle: 'सौदा पक्का करने से पहले मदद के लिए बनाए गए आसान विकल्प।',
      priceToolTitle: 'AI बाज़ार भाव सलाहकार',
      priceToolDesc: 'दर तय करने से पहले फसल की श्रेणी, मात्रा और सैंपल भाव सीमा देखें।',
      priceToolCta: 'भाव सलाहकार खोलें',
      voiceToolTitle: 'बोलकर मदद (Voice Assistant)',
      voiceToolDesc: 'हिंदी, इंग्लिश या हिंग्लिश में बोलकर या बटन दबाकर तुरंत जानकारी सुनें।',
      voiceToolCta: 'आवाज़ सहायता शुरू करें',
      stepsTitle: 'FasalDeal पर ऑर्डर कैसे पूरा होता है',
      step1Title: '01. फसल चुनें या जोड़ें',
      step1Desc: 'किसान अपनी फसल की मात्रा और ग्रेड डालते हैं। खरीदार सीधा रेट ऑफर भेजते हैं।',
      step2Title: '02. सौदा और गाड़ी तय करें',
      step2Desc: 'दोनों की सहमति के बाद नज़दीकी ट्रांसपोर्ट पार्टनर पिकअप समय स्वीकार करता है।',
      step3Title: '03. हर चरण की स्पष्ट जानकारी',
      step3Desc: 'खेत से लोडिंग से लेकर गोदाम तक पहुंचने तक हर अपडेट स्पष्ट दिखता है।',
    },
    login: {
      title: 'FasalDeal में लॉगिन करें',
      subtitle: 'अपना मोबाइल नंबर डालें या नीचे दिए गए डेमो बटन से तुरंत डैशबोर्ड देखें।',
      phoneLabel: 'मोबाइल नंबर',
      phonePlaceholder: 'जैसे 98765 43210',
      pinLabel: '4 अंकों का पिन',
      pinPlaceholder: 'जैसे 1234',
      roleLabel: 'अपनी भूमिका चुनें',
      submitCta: 'डैशबोर्ड में प्रवेश करें',
      quickDemoTitle: 'तुरंत डेमो लॉगिन (1 क्लिक)',
      quickDemoSubtitle: 'बिना फॉर्म भरे किसी भी भूमिका का डैशबोर्ड देखें।',
      noAccountText: 'क्या आप नए उपयोगकर्ता हैं?',
      createAccountLink: 'नया खाता बनाएं',
      validationError: 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
    },
    register: {
      title: 'अपना FasalDeal खाता बनाएं',
      subtitle: 'चरण 1: अपनी भूमिका चुनें। चरण 2: अपना नाम और गांव/शहर भरें।',
      step1Label: 'अपनी भूमिका चुनें',
      step2Label: 'आपकी जानकारी',
      farmerOptionDesc: 'मैं खेती करता हूँ और अपनी फसल सीधे बेचना चाहता हूँ।',
      buyerOptionDesc: 'मैं अनाज, तिलहन या सब्जियाँ थोक में खरीदता हूँ।',
      transportOptionDesc: 'मेरे पास पिकअप वैन, ट्रैक्टर ट्रॉली या ट्रक है।',
      fullNameLabel: 'पूरा नाम',
      fullNamePlaceholder: 'जैसे राजेश पटेल',
      phoneLabel: 'मोबाइल नंबर',
      phonePlaceholder: 'जैसे 98765 43210',
      locationLabel: 'गांव / कस्बा और जिला',
      locationPlaceholder: 'जैसे करनाल, हरियाणा',
      vehicleLabel: 'वाहन का प्रकार और क्षमता',
      vehiclePlaceholder: 'जैसे टाटा ऐस · 15 क्विंटल',
      createBtn: 'पंजीकरण पूरा करें',
      alreadyRegistered: 'पहले से खाता है?',
      signInLink: 'लॉगिन करें',
    },
    farmerDash: {
      title: 'किसान डैशबोर्ड',
      subtitle: 'अपनी फसल सूची देखें, खरीदारों के ऑफर जांचें और नई फसल जोड़ें।',
      addCropBtn: 'नई फसल जोड़ें',
      activeListingsLabel: 'सक्रिय फसलें',
      totalQtyLabel: 'कुल मात्रा',
      pendingOffersLabel: 'नए ऑफर',
      myListingsTitle: 'मेरी फसल सूची',
      addFormTitle: 'नई फसल की जानकारी डालें',
      cropNameLabel: 'फसल का नाम',
      varietyLabel: 'किस्म (Variety)',
      categoryLabel: 'श्रेणी',
      qtyLabel: 'मात्रा (क्विंटल में)',
      priceLabel: 'संभावित दर (रुपये / क्विंटल)',
      gradeLabel: 'गुणवत्ता ग्रेड',
      publishBtn: 'फसल सूची प्रकाशित करें',
      offersTitle: 'खरीदारों से आए ऑफर',
      acceptBtn: 'ऑफर स्वीकार करें',
      declineBtn: 'अस्वीकार करें',
      acceptedStatus: 'स्वीकृत',
      declinedStatus: 'अस्वीकृत',
      pendingStatus: 'समीक्षा बाकी',
      quickToolsTitle: 'किसानों के लिए उपयोगी उपकरण',
      checkPriceBtn: 'भाव मार्गदर्शन देखें',
      openVoiceBtn: 'आवाज़ से मदद लें',
      sellSectionTitle: 'अपनी फसल बेचें',
      sellSectionSubtitle: 'बाईं ओर फसल चुनें, दाईं ओर आसान जानकारी भरें, प्रीव्यू देखें और जमा करें।',
      leftPanelTitle: '1. अपनी फसल चुनें',
      cropSearchPlaceholder: 'फसल खोजें (गेहूं, धान, आलू, प्याज...)',
      otherCropLabel: 'अन्य फसल (Other Crop)',
      otherCropDesc: 'कोई भी दूसरी फसल लिखने के लिए दबाएं',
      otherCropInputLabel: 'फसल का नाम लिखें',
      otherCropPlaceholder: 'जैसे गन्ना, लहसुन, बाजरा...',
      noCropMatchText: 'सूची में यह फसल नहीं मिली।',
      useCustomCropBtn: 'अन्य फसल के रूप में चुनें',
      rightPanelTitle: '2. फसल विवरण और प्रीव्यू',
      selectedCropLabel: 'चुनी गई फसल',
      quantityInputLabel: 'मात्रा',
      unitLabel: 'इकाई (Unit)',
      unitKg: 'किलो (kg)',
      unitQuintal: 'क्विंटल',
      unitTonne: 'टन',
      optionalPriceLabel: 'अपेक्षित बिक्री भाव (₹ / क्विंटल · वैकल्पिक)',
      optionalPricePlaceholder: 'वैकल्पिक · जैसे 2450 (या खाली छोड़ें)',
      villageLabel: 'गांव / कस्बा',
      villagePlaceholder: 'जैसे तरावड़ी',
      districtLabel: 'जिला',
      districtPlaceholder: 'जैसे करनाल',
      manualLocationNote: 'हाथ से लिखें — जीपीएस या लोकेशन अनुमति की जरूरत नहीं है।',
      photoUploadLabel: 'फसल की फोटो (वैकल्पिक)',
      photoUploadBtn: 'फोटो चुनें',
      photoUploadHint: '5 MB तक JPG, PNG या WebP फोटो',
      photoRemoveBtn: 'फोटो हटाएं',
      photoTypeError: 'कृपया 5 MB से कम की सही फोटो (JPG, PNG या WebP) चुनें।',
      previewTitle: 'प्रकाशित करने से पहले सरल प्रीव्यू',
      openForOffersLabel: 'खरीदारों के ऑफर के लिए खुला',
      submitListingBtn: 'फसल सूची जमा करें',
      sellValidationError: 'कृपया फसल का नाम, 0 से अधिक मात्रा और गांव या जिला दर्ज करें।',
    },
    buyerDash: {
      title: 'खरीदार डैशबोर्ड',
      subtitle: 'अपने भेजे गए ऑफर, पक्के ऑर्डर और उपलब्ध फसलें एक जगह देखें।',
      activeRequestsLabel: 'भेजे गए ऑफर',
      committedVolumeLabel: 'कुल मांग मात्रा',
      confirmedOrdersLabel: 'सक्रिय ऑर्डर',
      myOffersTitle: 'आपके हाल के ऑफर',
      exploreCta: 'फसल बाज़ार देखें',
      trackOrdersCta: 'ऑर्डर ट्रैक करें',
      priceGuideCta: 'भाव सलाहकार खोलें',
      recommendedTitle: 'उपलब्ध किसान फसलें',
      sendInquiryBtn: 'ऑफर भेजें',
      noOffersTitle: 'अभी कोई ऑफर नहीं भेजा गया',
      noOffersDesc: 'किसान को सीधा ऑफर भेजने के लिए फसल बाज़ार देखें।',
    },
    transportDash: {
      title: 'ट्रांसपोर्ट पार्टनर डैशबोर्ड',
      subtitle: 'नज़दीकी फसल पिकअप लोड लें और डिलीवरी चरण अपडेट करें।',
      openJobsLabel: 'उपलब्ध पिकअप लोड',
      activeTripsLabel: 'सक्रिय ट्रिप',
      completedTripsLabel: 'पूर्ण ट्रिप',
      availableLoadsTitle: 'पिकअप के लिए उपलब्ध लोड',
      activeDeliveriesTitle: 'मेरे स्वीकृत लोड',
      acceptLoadBtn: 'लोड स्वीकार करें',
      markPickedUpBtn: 'पिकअप पूरा लिखें',
      markDeliveredBtn: 'डिलीवरी पूरी लिखें',
      pickupFrom: 'पिकअप स्थान',
      deliverTo: 'डिलीवरी स्थान',
      indicativeFare: 'अनुमानित किराया',
      loadAcceptedMsg: 'लोड आपकी सक्रिय ट्रिप सूची में जुड़ गया है।',
      statusOpen: 'खुला अनुरोध',
      statusAccepted: 'तय किया गया',
      statusPickedUp: 'रास्ते में',
      statusDelivered: 'डिलीवर हुआ',
    },
    marketplace: {
      title: 'फसल बाज़ार',
      subtitle: 'किसानों की डेमो फसल सूची। किसी भी फसल पर टैप करके ऑफर भेजें।',
      searchPlaceholder: 'गेहूं, चावल, जिला या किसान का नाम खोजें...',
      allCategories: 'सभी फसलें',
      grains: 'अनाज',
      pulses: 'दालें',
      oilseeds: 'तिलहन',
      vegetables: 'सब्ज़ियाँ',
      askingRateNote: 'डेमो संभावित दर',
      makeOfferBtn: 'ऑफर भेजें',
      modalTitle: 'किसान को ऑफर भेजें',
      offerQtyLabel: 'आवश्यक मात्रा (क्विंटल)',
      offerPriceLabel: 'आपकी ऑफर दर (रुपये / क्विंटल)',
      buyerNameLabel: 'आपका नाम / फर्म',
      submitOfferBtn: 'ऑफर जमा करें',
      offerSentTitle: 'ऑफर दर्ज हो गया (डेमो)',
      offerSentDesc: 'आपका डेमो ऑफर अब किसान और खरीदार दोनों डैशबोर्ड में दिखाई देगा।',
      emptyTitle: 'कोई मेल खाती फसल नहीं मिली',
      emptyDesc: 'कृपया खोज शब्द बदलें या दूसरी श्रेणी चुनें।',
      clearFiltersBtn: 'सभी फसलें दिखाएं',
    },
    priceAgent: {
      title: 'AI बाज़ार भाव सलाहकार',
      subtitle: 'फसल के ग्रेड और मात्रा के अनुसार सैंपल भाव सीमा और तैयारी सुझाव पाएं।',
      disclaimerTitle: 'केवल डेमो उदाहरण — लाइव मंडी भाव नहीं',
      disclaimerText:
        'नीचे दिखाए गए आंकड़े केवल इंटरफेस प्रदर्शन के लिए सैंपल उदाहरण हैं। इन्हें असली या लाइव मंडी दर न मानें।',
      selectCropLabel: '1. फसल चुनें',
      selectGradeLabel: '2. गुणवत्ता ग्रेड चुनें',
      quantityLabel: '3. मात्रा लिखें (क्विंटल)',
      calculateBtn: 'भाव मार्गदर्शन देखें',
      sampleBandLabel: 'उदाहरण सैंपल भाव सीमा',
      estimatedTotalLabel: 'अनुमानित डेमो मूल्य सीमा',
      seasonalGuidanceLabel: 'मौसम और भंडारण सुझाव',
      qualityChecklistLabel: 'सौदे से पहले गुणवत्ता जांच',
      voiceReadoutBtn: 'आवाज़ में सुनें',
      stopReadoutBtn: 'आवाज़ रोकें',
    },
    voiceAssistant: {
      title: 'आवाज़ सहायता (Voice Assistant)',
      subtitle: 'बोलकर या सवाल पर टैप करके आसान जवाब पाएं।',
      micReady: 'बड़ा हरा बटन दबाएं और अपना सवाल बोलें।',
      micListening: 'सुन रहे हैं... कृपया साफ बोलें।',
      micNotSupported: 'इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है। नीचे दिए गए सवाल टैप करें या लिखें।',
      tapToSpeak: 'बोलने के लिए दबाएं',
      stopListening: 'सुनना बंद करें',
      typeInsteadLabel: 'या अपना सवाल लिखें',
      typePlaceholder: 'गेहूं बेचने, भाव जानकारी, गाड़ी या ऑर्डर के बारे में पूछें...',
      askBtn: 'जवाब पाएं',
      samplePromptsTitle: 'तुरंत सवाल चुनें',
      samplePrompts: [
        'मैं अपनी गेहूं की फसल कैसे जोड़ूं?',
        'सरसों का सैंपल भाव मार्गदर्शन क्या है?',
        'फसल ले जाने के लिए गाड़ी कैसे मिलेगी?',
        'मेरा ऑर्डर कहाँ तक पहुंचा है?',
      ],
      responseTitle: 'सहायक का जवाब',
      speakReplyBtn: 'बोलकर सुनाएं',
      goToSuggestedBtn: 'सुझाए गए पेज पर जाएं',
    },
    orders: {
      title: 'ऑर्डर चरण ट्रैकिंग',
      subtitle: 'खेत से पिकअप लेकर खरीदार तक डिलीवरी के साफ चरण।',
      disclaimerNote:
        'यह केवल डेमो चरण सूची है। इसमें लाइव जीपीएस मैप ट्रैकिंग या असली भुगतान नहीं है।',
      selectOrderLabel: 'ऑर्डर चुनें',
      farmerLabel: 'किसान (विक्रेता)',
      buyerLabel: 'खरीदार (व्यापारी)',
      transportLabel: 'ट्रांसपोर्ट पार्टनर',
      vehicleLabel: 'वाहन',
      quantityLabel: 'मात्रा',
      agreedRateLabel: 'तय डेमो दर',
      estimatedValueLabel: 'अनुमानित सौदा मूल्य',
      milestonesTitle: 'डिलीवरी के चरण',
      advanceStageBtn: 'अगला चरण दिखाएं (डेमो)',
      completedBadgeText: 'सभी चरण पूरे हुए',
      paymentSummaryTitle: 'लेन-देन संदर्भ',
      noOrdersTitle: 'अभी कोई ऑर्डर नहीं है',
      noOrdersDesc: 'ऑर्डर चरण देखने के लिए फसल बाज़ार या किसान डैशबोर्ड से सौदा पक्का करें।',
      milestoneUpdatedMsg: 'ऑर्डर का अगला चरण अपडेट हो गया (डेमो)।',
    },
    uxStates: {
      cropAddedMsg: 'आपकी फसल अब फसल बाज़ार में दिखाई दे रही है।',
      cropFormError: 'कृपया फसल का नाम, सही मात्रा और संभावित दर भरें।',
      offerAcceptedMsg: 'ऑफर स्वीकार हुआ और ऑर्डर ट्रैकिंग में जुड़ गया।',
      offerDeclinedMsg: 'खरीदार का ऑफर अस्वीकार कर दिया गया।',
      noListingsTitle: 'अभी कोई फसल नहीं जोड़ी गई',
      noListingsDesc: 'अपनी पहली फसल जोड़ने के लिए ऊपर "नई फसल जोड़ें" दबाएं।',
      noOffersTitle: 'अभी कोई नया ऑफर नहीं है',
      noOffersDesc: 'खरीदारों के आने वाले ऑफर यहाँ दिखाई देंगे।',
      transportUpdatedMsg: 'ट्रिप की स्थिति अपडेट हो गई।',
      noAssignedTrips: 'अभी कोई ट्रिप तय नहीं है। बाईं ओर से उपलब्ध पिकअप लोड स्वीकार करें।',
      viewMarketBtn: 'फसल बाज़ार देखें',
      viewOrderBtn: 'ऑर्डर ट्रैक करें',
      offerQtyError: 'कृपया उपलब्ध मात्रा के भीतर सही संख्या डालें।',
      offerPriceError: 'कृपया सही ऑफर दर दर्ज करें।',
      pinError: 'कृपया 4 अंकों का पिन डालें या नीचे 1-क्लिक डेमो चुनें।',
      priceQtyError: 'कृपया 1 क्विंटल या उससे अधिक मात्रा दर्ज करें।',
      voiceEmptyError: 'कृपया पहले बोलें या अपना सवाल लिखें।',
      speechUnsupportedNote: 'इस ब्राउज़र में आवाज़ चलाना उपलब्ध नहीं है, कृपया नीचे उत्तर पढ़ें।',
      calculatingText: 'भाव जानकारी तैयार हो रही है...',
      prefillDraftBanner: 'FasalDeal Assistant ने यह ड्राफ्ट भरा है। कृपया विवरण जांचें और पक्का करने के लिए "फसल सूची प्रकाशित करें" दबाएं।',
    },
    chatbot: {
      name: 'FasalDeal सहायक',
      subtitle: 'हिंदी, इंग्लिश और हिंग्लिश में सरल मदद',
      openBtnLabel: 'FasalDeal सहायक',
      minimizeLabel: 'चैट छोटा करें',
      closeLabel: 'चैट बंद करें',
      clearLabel: 'नई चैट',
      micStartLabel: 'बोलकर पूछें',
      micStopLabel: 'सुनना रोकें',
      speakOnLabel: 'आवाज़ उत्तर चालू',
      speakOffLabel: 'आवाज़ उत्तर बंद',
      replayLabel: 'सुनें',
      inputPlaceholder: 'फसल बेचने, मंडी भाव, खरीदार या ऑर्डर के बारे में पूछें...',
      sendLabel: 'भेजें',
      thinkingText: 'FasalDeal सहायक जानकारी देख रहा है...',
      micUnavailableText: 'यहाँ माइक्रोफ़ोन उपलब्ध नहीं है। आप नीचे लिखकर आसानी से पूछ सकते हैं।',
      voiceUnsupportedText: 'इस ब्राउज़र में आवाज़ चलाना उपलब्ध नहीं है।',
      roleContextVisitor: 'नया परिचय',
      roleContextFarmer: 'किसान सहायता',
      roleContextBuyer: 'खरीदार सहायता',
      roleContextTransport: 'ट्रांसपोर्ट सहायता',
      welcomeVisitor: 'नमस्ते! मैं FasalDeal सहायक हूँ। यह मंच किसानों, खरीदारों और ट्रांसपोर्ट पार्टनर को सीधे जोड़ता है। बताइए मैं आपकी क्या मदद करूँ?',
      welcomeFarmer: 'नमस्ते किसान भाई/बहन! मैं फसल जोड़ने, खरीदारों के ऑफर समझने और मंडी भाव की जानकारी देखने में आपकी मदद कर सकता हूँ।',
      welcomeBuyer: 'नमस्ते! मैं उपलब्ध फसलें खोजने, लॉट की तुलना करने और ऑर्डर ट्रैक करने में आपकी मदद कर सकता हूँ।',
      welcomeTransport: 'नमस्ते! मैं पिकअप अनुरोध समझने, किराया विवरण और डिलीवरी चरण अपडेट करने में आपकी मदद कर सकता हूँ।',
      suggestedLabel: 'ये सवाल पूछकर देखें:',
      suggestedQuestions: [
        'मैं अपनी फसल कैसे बेच सकता हूँ?',
        'आज आलू का मंडी भाव क्या है?',
        'मैं खरीदार कैसे ढूंढ सकता हूँ?',
        'मैं अपना ऑर्डर कैसे ट्रैक करूँ?',
        'मैं ट्रांसपोर्ट पार्टनर के रूप में कैसे जुड़ूँ?',
      ],
      confirmPrefillBtn: 'फॉर्म में जांचें और पक्का करें',
      confirmNavigateBtn: 'सुझाया गया पेज खोलें',
      confirmationNote: 'आपकी पुष्टि के बिना कोई फसल प्रकाशित या भुगतान नहीं होगा।',
      offlineErrorTitle: 'अभी AI सहायक से संपर्क नहीं हो पाया',
      offlineErrorBody: 'चिंता न करें, आप सीधे नीचे दिए आसान पेज खोल सकते हैं:',
      retryBtn: 'फिर कोशिश करें',
      quickLinksLabel: 'मुख्य पेज:',
    },
    buyerFarmerChat: {
      chatsBtn: 'चैट (Chats)',
      drawerTitle: 'खरीदार – किसान चैट',
      drawerSubtitle: 'खरीदार और किसान के बीच निजी सौदा बातचीत।',
      requestChatBtn: 'चैट का अनुरोध करें',
      statusPendingBtn: 'प्रतीक्षा में (Pending)',
      statusAcceptedBtn: 'चैट खोलें',
      statusRejectedBtn: 'अस्वीकार किया गया',
      ownListingBtn: 'आपकी फसल',
      statusPendingLabel: 'प्रतीक्षा में',
      statusAcceptedLabel: 'स्वीकृत',
      statusRejectedLabel: 'अस्वीकृत',
      rejectedNotice: 'किसान ने यह चैट अनुरोध अस्वीकार कर दिया है।',
      farmerSectionTitle: 'चैट अनुरोध और खरीदार चैट',
      farmerSectionSubtitle: 'खरीदारों के चैट अनुरोध देखें और निजी चैट में सौदे की बात करें।',
      incomingRequestsTitle: 'नए चैट अनुरोध',
      conversationsTitle: 'चैट सूची',
      noIncomingRequests: 'अभी किसी खरीदार का नया चैट अनुरोध नहीं है।',
      noConversations: 'अभी कोई चैट नहीं है। खरीदार फसल पर "चैट का अनुरोध करें" दबा सकते हैं।',
      acceptChatBtn: 'स्वीकार करें',
      rejectChatBtn: 'अस्वीकार करें',
      openChatBtn: 'चैट खोलें',
      unreadLabel: 'नए संदेश',
      backToListBtn: 'सभी चैट',
      liveModeBadge: 'लाइव क्लाउड चैट',
      demoModeBadge: 'लोकल डेमो प्रीव्यू',
      liveModeNote: 'Firebase में सुरक्षित निजी चैट — केवल खरीदार और किसान ही पढ़ सकते हैं।',
      demoModeNote: 'यह सैंपल फसलों के लिए लोकल सत्र प्रीव्यू है। लाइव चैट के लिए Google से साइन-इन करें।',
      googleSignInBtn: 'लाइव चैट के लिए Google साइन-इन करें',
      googleSignedInAs: 'क्लाउड खाता:',
      signOutFirebaseBtn: 'Google लॉगआउट',
      privacyNotice: 'निजी फोन और ईमेल छिपे रहते हैं — सौदे की सभी बातें यहीं सुरक्षित करें।',
      messagePlaceholder: 'भाव, गुणवत्ता या गाड़ी के बारे में संदेश लिखें...',
      sendMsgBtn: 'भेजें',
      noMessagesYet: 'चैट स्वीकार हो गई! बात शुरू करने के लिए नीचे विषय चुनें या संदेश लिखें।',
      topicsTitle: 'सौदे के विषय (टैप करके जोड़ें)',
      topicPrice: 'फसल का भाव',
      topicQuantity: 'मात्रा',
      topicQuality: 'फसल की गुणवत्ता',
      topicTransport: 'ट्रांसपोर्ट / गाड़ी',
      topicDeliveryDate: 'डिलीवरी तारीख',
      topicPaymentTerms: 'भुगतान शर्तें',
      dealPanelTitle: 'सौदे की पक्की शर्तें',
      dealPanelSubtitle: 'बातचीत से अपने आप ऑर्डर नहीं बनता। दोनों की पुष्टि के बाद ही ऑर्डर बनेगा।',
      toggleDealBtn: 'सौदा शर्तें',
      fieldPrice: 'तय भाव (₹ / क्विंटल)',
      fieldQuantity: 'मात्रा (क्विंटल)',
      fieldQuality: 'फसल गुणवत्ता ग्रेड',
      fieldTransport: 'ट्रांसपोर्ट व्यवस्था',
      fieldDeliveryDate: 'डिलीवरी तारीख',
      fieldPaymentTerms: 'भुगतान की शर्तें',
      proposeTermsBtn: 'सौदा शर्तें भेजें',
      updateTermsBtn: 'शर्तें बदलें',
      confirmTermsBtn: 'तय शर्तें पक्की करें',
      buyerConfirmedLabel: 'खरीदार ने पक्का किया',
      farmerConfirmedLabel: 'किसान ने पक्का किया',
      waitingBuyerConfirm: 'खरीदार की पुष्टि बाकी',
      waitingFarmerConfirm: 'किसान की पुष्टि बाकी',
      bothConfirmedNote: 'खरीदार और किसान दोनों ने शर्तें मान ली हैं! अब ऑर्डर बनाएं।',
      createOrderBtn: 'पक्का ऑर्डर बनाएं',
      orderCreatedBanner: 'दोनों की सहमति से पक्का ऑर्डर बन गया।',
      viewCreatedOrderBtn: 'ऑर्डर ट्रैक करें',
      noAutoOrderNote: 'दोनों के समीक्षा और पुष्टि करने पर ही ऑर्डर बनेगा।',
      requestSentBanner: 'किसान को चैट अनुरोध भेज दिया गया है।',
      duplicateRequestNote: 'इस फसल के लिए चैट अनुरोध पहले ही भेजा जा चुका है।',
      dealValidationError: 'कृपया सही भाव, मात्रा, ट्रांसपोर्ट, तारीख और भुगतान शर्तें भरें।',
    },
    connections: {
      pageTitle: 'मेरे संपर्क (My Connections)',
      pageSubtitle: 'आपके भरोसेमंद नेटवर्क में जुड़े किसान, खरीदार और ट्रांसपोर्ट पार्टनर।',
      requestsPageTitle: 'कनेक्शन अनुरोध',
      requestsPageSubtitle: 'आए हुए अनुरोध स्वीकार या अस्वीकार करें और भेजे गए अनुरोध देखें।',
      connectBtn: 'जोड़ें (Connect)',
      requestSentBtn: 'अनुरोध भेजा गया',
      acceptRejectLabel: 'स्वीकार / अस्वीकार',
      acceptBtn: 'स्वीकार करें',
      rejectBtn: 'अस्वीकार करें',
      connectedBtn: 'जुड़े हुए (Connected)',
      declinedBtn: 'अस्वीकृत',
      messageBtn: 'संदेश भेजें',
      removeBtn: 'हटाएं',
      confirmRemoveBtn: 'हटाना पक्का करें',
      cancelRemoveBtn: 'रखें',
      incomingTitle: 'आए हुए अनुरोध',
      sentTitle: 'भेजे गए अनुरोध',
      myConnectionsTitle: 'स्वीकृत संपर्क',
      discoverTitle: 'किसान, खरीदार और ट्रांसपोर्ट पार्टनर खोजें',
      discoverSubtitle: 'सीधे व्यापार और समन्वय के लिए प्रोफाइल से जुड़ें।',
      filterAll: 'सभी भूमिकाएँ',
      filterFarmers: 'किसान',
      filterBuyers: 'खरीदार',
      filterTransport: 'ट्रांसपोर्ट पार्टनर',
      noConnectionsTitle: 'अभी कोई संपर्क नहीं जुड़ा है',
      noConnectionsDesc: 'नीचे या फसल बाज़ार में किसी भी किसान, खरीदार या ट्रांसपोर्ट पार्टनर पर "जोड़ें (Connect)" दबाएं।',
      noIncomingTitle: 'कोई नया कनेक्शन अनुरोध नहीं है',
      noIncomingDesc: 'जब कोई अन्य उपयोगकर्ता आपको अनुरोध भेजेगा, तो वह यहाँ दिखेगा।',
      noSentTitle: 'कोई भेजा गया अनुरोध नहीं है',
      noSentDesc: 'आपके द्वारा भेजे गए कनेक्शन अनुरोध की स्थिति यहाँ दिखेगी।',
      notificationsTitle: 'सूचनाएं (Notifications)',
      noNotifications: 'अभी कोई सूचना नहीं है।',
      markAllReadBtn: 'सभी पढ़ी हुई मानें',
      notifReqSuffix: 'ने आपको कनेक्शन अनुरोध भेजा है।',
      notifAccSuffix: 'ने आपका कनेक्शन अनुरोध स्वीकार कर लिया है।',
      liveCloudBadge: 'लाइव क्लाउड सिंक',
      demoPreviewBadge: 'डेमो प्रीव्यू',
      liveCloudNote: 'जुड़े हुए संपर्क Firebase में सुरक्षित हैं और निजी चैट केवल जुड़े उपयोगकर्ताओं के लिए खुली है।',
      demoPreviewNote: 'सैंपल प्रोफाइल लोकल डेमो प्रीव्यू में चलते हैं। लाइव क्लाउड उपयोगकर्ताओं से जुड़ने के लिए Google साइन-इन करें।',
      googleSignInRequired: 'लाइव क्लाउड कनेक्शन अनुरोध भेजने के लिए Google से साइन-इन करें।',
      selfConnectBlocked: 'आप स्वयं को कनेक्शन अनुरोध नहीं भेज सकते।',
      duplicateBlocked: 'इस उपयोगकर्ता के साथ अनुरोध या संपर्क पहले से मौजूद है।',
      requestSentSuccess: 'कनेक्शन अनुरोध भेज दिया गया है।',
      acceptedSuccess: 'कनेक्शन स्वीकार हो गया! अब आप निजी चैट कर सकते हैं।',
      rejectedSuccess: 'कनेक्शन अनुरोध अस्वीकार कर दिया गया।',
      removedSuccess: 'संपर्क हटा दिया गया और निजी चैट बंद कर दी गई।',
      simulateIncomingBtn: 'डेमो प्रीव्यू: सैंपल अनुरोध प्राप्त करें',
      simulateIncomingDesc: 'एक ही ब्राउज़र में डेमो जांच रहे हैं? आने वाली सूचना और स्वीकार/अस्वीकार बटन देखने के लिए दबाएं।',
      directChatLabel: 'जुड़े नेटवर्क की निजी चैट',
      directChatSubtitle: 'केवल जुड़े हुए संपर्कों के बीच निजी बातचीत।',
      removedChatBlocked: 'यह संपर्क हटा दिया गया है, इसलिए यह निजी चैट अब बंद है।',
      viewRequestsBtn: 'कनेक्शन अनुरोध',
      viewConnectionsBtn: 'मेरे संपर्क',
    },
    footer: {
      tagline: 'ग्रामीण भारत को जोड़ने वाला सरल कृषि बाज़ार।',
      disclaimer:
        'यह फ्रंटएंड डेमो है। इसमें लाइव मंडी भाव, असली ऑनलाइन पेमेंट या लाइव जीपीएस ट्रैकिंग शामिल नहीं है।',
      linksTitle: 'मुख्य पेज',
      rolesTitle: 'भूमिका डैशबोर्ड',
    },
  },
  hinglish: {
    brand: 'FasalDeal',
    langName: 'Hinglish',
    nav: {
      marketplace: 'Mandi Market',
      priceAgent: 'Price Agent',
      voice: 'Voice Help',
      orders: 'Orders',
      dashboards: 'Dashboards',
      signIn: 'Login',
      register: 'Register',
      signOut: 'Logout',
      home: 'Home',
      connections: 'Connections',
      connectionRequests: 'Requests',
    },
    common: {
      english: 'English',
      hindi: 'हिन्दी',
      hinglish: 'Hinglish',
      languageLabel: 'Bhasha',
      demoBannerTitle: 'Interactive Demo Preview',
      demoBannerBody:
        'Yahan sample crops, demo price guide aur step-by-step order milestones dikhaye gaye hain. Koi live mandi rate, real payment ya live GPS nahi hai.',
      quintal: 'Quintal',
      perQuintal: '/ quintal',
      viewAll: 'Sab Dekhein',
      backToHome: 'Home Par Jayein',
      submit: 'Submit Karein',
      cancel: 'Cancel',
      save: 'Save Karein',
      status: 'Status',
      roleFarmer: 'Kisan (Seller)',
      roleBuyer: 'Buyer (Trader)',
      roleTransport: 'Transport Partner',
      demoModeActive: 'Signed in as',
      switchRoleHint: 'Role Badlein',
      loadingLabel: 'Load ho raha hai...',
      closeBtn: 'Band Karein',
      viewOrderBtn: 'Order Dekhein',
    },
    landing: {
      heroTitle: 'Kisan, Kharidar aur Transport ke liye seedha fasal vyapar.',
      heroSubtitle:
        'Apni fasal kuch seconds mein list karein, sample price guidance dekhein, pickup gaadi set karein aur aasan steps mein order track karein.',
      heroPrimaryCta: 'Apna Account Banayein',
      heroSecondaryCta: 'Fasal Market Dekhein',
      heroVoiceCta: 'Bolkar Madad Lein',
      trustLine: 'First-time smartphone users ke liye aasan · Bade buttons · Hindi aur Hinglish voice help',
      rolesTitle: 'Ek platform par teen jude hue roles',
      rolesSubtitle: 'FasalDeal kaise kaam karta hai dekhne ke liye apna dashboard chunein.',
      farmerCardTitle: 'Kisan (Sellers)',
      farmerCardDesc: 'Fasal ki matra aur grade post karein, buyer offers dekhein aur sample rate range check karein.',
      farmerCardAction: 'Farmer Dashboard Kholein',
      buyerCardTitle: 'Buyers (Traders)',
      buyerCardDesc: 'District aur quality ke hisaab se fasal dhundhein, seedha offer bhejein aur pickup plan karein.',
      buyerCardAction: 'Buyer Dashboard Kholein',
      transportCardTitle: 'Transport Partners',
      transportCardDesc: 'Gaon se mandi pickup loads accept karein, wazan dekhein aur delivery steps update karein.',
      transportCardAction: 'Transport Dashboard Kholein',
      featuredTitle: 'Featured demo fasal lots',
      featuredSubtitle: 'Kisan ka gaon, quality grade aur sample rate dikhane wale listings.',
      browseMarketplaceCta: 'Poora Market Dekhein',
      toolsTitle: 'Sahi faisle ke liye smart tools',
      toolsSubtitle: 'Deal final karne se pehle bina confusion ke madad paayein.',
      priceToolTitle: 'AI Market Price Agent',
      priceToolDesc: 'Rate bolne se pehle fasal grade, quintal aur sample reference band check karein.',
      priceToolCta: 'Price Agent Check Karein',
      voiceToolTitle: 'Voice Assistant (Bolkar Madad)',
      voiceToolDesc: 'English, Hindi ya Hinglish mein bolein ya tap karein aur turant jawab sunein.',
      voiceToolCta: 'Voice Help Shuru Karein',
      stepsTitle: 'FasalDeal par order kaise aage badhta hai',
      step1Title: '01. Fasal List ya Select Karein',
      step1Desc: 'Kisan apni fasal ki quantity aur grade daalte hain. Buyer seedha rate offer bhejta hai.',
      step2Title: '02. Deal aur Gaadi Confirm Karein',
      step2Desc: 'Dono side agree hone par paas ka transport partner pickup schedule accept karta hai.',
      step3Title: '03. Clear Milestones Track Karein',
      step3Desc: 'Khet se loading se lekar warehouse delivery tak har step sabko saaf dikhta hai.',
    },
    login: {
      title: 'FasalDeal mein Login karein',
      subtitle: 'Apna mobile number daalein ya neeche 1-tap demo account se turant check karein.',
      phoneLabel: 'Mobile Number',
      phonePlaceholder: 'jaise 98765 43210',
      pinLabel: '4-Digit PIN',
      pinPlaceholder: 'jaise 1234',
      roleLabel: 'Apna Role Chunein',
      submitCta: 'Dashboard Kholein',
      quickDemoTitle: 'Quick Demo Login (1-Tap)',
      quickDemoSubtitle: 'Bina form bhare kisi bhi role ka dashboard test karein.',
      noAccountText: 'FasalDeal par naye hain?',
      createAccountLink: 'Naya Account Banayein',
      validationError: 'Kripya sahi 10-digit mobile number daalein.',
    },
    register: {
      title: 'Apna FasalDeal account banayein',
      subtitle: 'Step 1: Apna role chunein. Step 2: Apna naam aur gaon/shehar bharein.',
      step1Label: 'Apna Role Chunein',
      step2Label: 'Aapki Jankari',
      farmerOptionDesc: 'Main kisan hoon aur apni fasal seedha buyers ko bechna chahta hoon.',
      buyerOptionDesc: 'Main anaj, tilhan ya sabzi bulk mein kharidta hoon.',
      transportOptionDesc: 'Mere paas pickup van, tractor trolley ya truck hai.',
      fullNameLabel: 'Poora Naam',
      fullNamePlaceholder: 'jaise Rajesh Patel',
      phoneLabel: 'Mobile Number',
      phonePlaceholder: 'jaise 98765 43210',
      locationLabel: 'Gaon / Town aur District',
      locationPlaceholder: 'jaise Karnal, Haryana',
      vehicleLabel: 'Gaadi ka Type aur Capacity',
      vehiclePlaceholder: 'jaise Tata Ace · 15 Quintal',
      createBtn: 'Registration Complete Karein',
      alreadyRegistered: 'Pehle se account hai?',
      signInLink: 'Login Karein',
    },
    farmerDash: {
      title: 'Kisan (Farmer) Dashboard',
      subtitle: 'Apni fasal listings sambhalein, buyers ke offers dekhein aur nayi fasal add karein.',
      addCropBtn: 'Nayi Fasal Jodein',
      activeListingsLabel: 'Active Lots',
      totalQtyLabel: 'Kul Matra',
      pendingOffersLabel: 'Naye Offers',
      myListingsTitle: 'Meri Fasal Listings',
      addFormTitle: 'Nayi Fasal Post Karein',
      cropNameLabel: 'Fasal ka Naam',
      varietyLabel: 'Kism (Variety)',
      categoryLabel: 'Category',
      qtyLabel: 'Matra (Quintal mein)',
      priceLabel: 'Expected Rate (INR / Quintal)',
      gradeLabel: 'Quality Grade',
      publishBtn: 'Fasal Publish Karein',
      offersTitle: 'Buyers se Aaye Offers',
      acceptBtn: 'Offer Accept Karein',
      declineBtn: 'Decline',
      acceptedStatus: 'Accepted',
      declinedStatus: 'Declined',
      pendingStatus: 'Review Baaki',
      quickToolsTitle: 'Kisan ke liye Helpful Tools',
      checkPriceBtn: 'Price Reference Dekhein',
      openVoiceBtn: 'Voice Assistant Kholein',
      sellSectionTitle: 'Apni Fasal Bechein (Sell My Crops)',
      sellSectionSubtitle: 'Left side se fasal chunein, right side details bharein, preview dekhein aur submit karein.',
      leftPanelTitle: '1. Apni Fasal Chunein',
      cropSearchPlaceholder: 'Fasal search karein (Gehun, Chawal, Aalu, Pyaaz...)',
      otherCropLabel: 'Other Crop (Anya Fasal)',
      otherCropDesc: 'Koi bhi alag fasal ka naam likhne ke liye tap karein',
      otherCropInputLabel: 'Fasal ka Naam Likhein',
      otherCropPlaceholder: 'jaise Ganna, Lahsun, Bajra...',
      noCropMatchText: 'Popular list mein yeh fasal nahi mili.',
      useCustomCropBtn: 'Other Crop mein Chunein',
      rightPanelTitle: '2. Fasal Details aur Preview',
      selectedCropLabel: 'Chuni Hui Fasal',
      quantityInputLabel: 'Matra (Quantity)',
      unitLabel: 'Unit',
      unitKg: 'kg',
      unitQuintal: 'Quintal',
      unitTonne: 'Tonne',
      optionalPriceLabel: 'Expected Selling Price (₹ / Quintal · Optional)',
      optionalPricePlaceholder: 'Optional · jaise 2450 (ya khali chhodein)',
      villageLabel: 'Gaon / Town',
      villagePlaceholder: 'jaise Taraori',
      districtLabel: 'District (Jila)',
      districtPlaceholder: 'jaise Karnal',
      manualLocationNote: 'Haath se likhein — GPS ya location permission zaroori nahi hai.',
      photoUploadLabel: 'Fasal ki Photo (Optional)',
      photoUploadBtn: 'Photo Upload Karein',
      photoUploadHint: '5 MB tak JPG, PNG ya WebP image',
      photoRemoveBtn: 'Photo Hatayein',
      photoTypeError: 'Kripya 5 MB se chhoti sahi photo (JPG, PNG ya WebP) select karein.',
      previewTitle: 'Publish se Pehle Simple Preview',
      openForOffersLabel: 'Buyers ke Offer ke Liye Khula',
      submitListingBtn: 'Submit Listing',
      sellValidationError: 'Kripya fasal ka naam, sahi quantity aur gaon ya jila bharein.',
    },
    buyerDash: {
      title: 'Buyer & Trader Dashboard',
      subtitle: 'Apne bheje gaye offers, confirmed orders aur taza fasal lots dekhein.',
      activeRequestsLabel: 'Bheje Gaye Offers',
      committedVolumeLabel: 'Total Demand',
      confirmedOrdersLabel: 'Active Orders',
      myOffersTitle: 'Aapke Haal ke Offers',
      exploreCta: 'Market Dekhein',
      trackOrdersCta: 'Orders Track Karein',
      priceGuideCta: 'Price Agent Kholein',
      recommendedTitle: 'Available Fasal Lots',
      sendInquiryBtn: 'Offer Bhejein',
      noOffersTitle: 'Abhi koi offer nahi bheja gaya',
      noOffersDesc: 'Kisan ko seedha offer bhejne ke liye Crop Marketplace dekhein.',
    },
    transportDash: {
      title: 'Transport Partner Dashboard',
      subtitle: 'Gaon se pickup requests accept karein aur delivery status update karein.',
      openJobsLabel: 'Open Pickup Requests',
      activeTripsLabel: 'Active Trips',
      completedTripsLabel: 'Completed Trips',
      availableLoadsTitle: 'Available Farm Pickup Loads',
      activeDeliveriesTitle: 'Meri Assigned Trips',
      acceptLoadBtn: 'Load Accept Karein',
      markPickedUpBtn: 'Picked Up Mark Karein',
      markDeliveredBtn: 'Delivered Mark Karein',
      pickupFrom: 'Pickup Jagah',
      deliverTo: 'Drop Jagah',
      indicativeFare: 'Sample Kiraya',
      loadAcceptedMsg: 'Load aapki Assigned Trips list mein add ho gaya hai.',
      statusOpen: 'Open Request',
      statusAccepted: 'Scheduled',
      statusPickedUp: 'Raaste Mein',
      statusDelivered: 'Delivered',
    },
    marketplace: {
      title: 'Fasal Marketplace',
      subtitle: 'Kisanon ki demo fasal listings. Offer bhejne ke liye kisi bhi fasal par tap karein.',
      searchPlaceholder: 'Gehun, chawal, district ya kisan search karein...',
      allCategories: 'Sabhi Fasalein',
      grains: 'Anaj (Grains)',
      pulses: 'Daalein (Pulses)',
      oilseeds: 'Tilhan (Oilseeds)',
      vegetables: 'Sabziyan',
      askingRateNote: 'Demo asking rate',
      makeOfferBtn: 'Offer Bhejein',
      modalTitle: 'Kisan ko Offer Bhejein',
      offerQtyLabel: 'Chahiye Matra (Quintal)',
      offerPriceLabel: 'Aapka Offer Rate (INR / Quintal)',
      buyerNameLabel: 'Aapka Naam / Firm',
      submitOfferBtn: 'Offer Submit Karein',
      offerSentTitle: 'Offer Save Ho Gaya (Demo)',
      offerSentDesc: 'Aapka demo offer ab Farmer aur Buyer dono dashboards mein dikh raha hai.',
      emptyTitle: 'Koi matching fasal nahi mili',
      emptyDesc: 'Search clear karein ya doosri category select karein.',
      clearFiltersBtn: 'Sabhi Fasalein Dikhaayein',
    },
    priceAgent: {
      title: 'AI Market Price Agent',
      subtitle: 'Fasal grade aur quantity ke hisaab se sample price guide aur quality tips dekhein.',
      disclaimerTitle: 'Sirf Demo Reference — Live Mandi Rate Nahi',
      disclaimerText:
        'Neeche diye gaye numbers sirf frontend demo ke liye sample bands hain. Inhe live mandi bhav ya official rate na samjhein.',
      selectCropLabel: '1. Fasal Chunein',
      selectGradeLabel: '2. Quality Grade Chunein',
      quantityLabel: '3. Matra Daalein (Quintal)',
      calculateBtn: 'Guidance Dekhein',
      sampleBandLabel: 'Sample Reference Price Band',
      estimatedTotalLabel: 'Estimated Demo Lot Value',
      seasonalGuidanceLabel: 'Season aur Storage Tips',
      qualityChecklistLabel: 'Rate Bolne se Pehle Quality Check',
      voiceReadoutBtn: 'Awaaz Mein Sunein',
      stopReadoutBtn: 'Awaaz Rokein',
    },
    voiceAssistant: {
      title: 'Voice Assistant',
      subtitle: 'Bolein ya aasan sawal par tap karein. Bina typing ke turant madad.',
      micReady: 'Bada green button dabayein aur apna sawal bolein.',
      micListening: 'Sun rahe hain... ab saaf bolein.',
      micNotSupported: 'Browser voice input yahan available nahi hai. Neeche sample sawal tap karein ya type karein.',
      tapToSpeak: 'Bolne ke Liye Dabayein',
      stopListening: 'Sunna Band Karein',
      typeInsteadLabel: 'Ya apna sawal type karein',
      typePlaceholder: 'Gehun bechne, price guide, gaadi ya order tracking ke baare mein poochein...',
      askBtn: 'Jawab Paayein',
      samplePromptsTitle: 'Quick sawal tap karein',
      samplePrompts: [
        'Main apni gehun ki fasal kaise list karoon?',
        'Sarson ka sample price guide kya hai?',
        'Fasal pickup ke liye truck kaise book hoga?',
        'Mera order abhi kis stage par hai?',
      ],
      responseTitle: 'Assistant ka Jawab',
      speakReplyBtn: 'Bolkar Sunayein',
      goToSuggestedBtn: 'Suggested Page Kholein',
    },
    orders: {
      title: 'Order Milestone Tracking',
      subtitle: 'Khet se pickup se lekar buyer delivery tak saaf step-by-step updates.',
      disclaimerNote:
        'Yeh sirf demo milestone tracking hai. Is preview mein live GPS map ya real money transfer nahi hai.',
      selectOrderLabel: 'Order Chunein',
      farmerLabel: 'Kisan (Seller)',
      buyerLabel: 'Buyer (Trader)',
      transportLabel: 'Transport Partner',
      vehicleLabel: 'Gaadi',
      quantityLabel: 'Matra',
      agreedRateLabel: 'Agreed Demo Rate',
      estimatedValueLabel: 'Estimated Deal Value',
      milestonesTitle: 'Delivery Milestones',
      advanceStageBtn: 'Next Milestone Dikhaayein (Demo)',
      completedBadgeText: 'Sabhi Steps Complete',
      paymentSummaryTitle: 'Settlement Reference',
      noOrdersTitle: 'Abhi koi order nahi hai',
      noOrdersDesc: 'Milestone tracking dekhne ke liye Marketplace ya Farmer Dashboard se deal confirm karein.',
      milestoneUpdatedMsg: 'Order milestone update ho gaya (Demo).',
    },
    uxStates: {
      cropAddedMsg: 'Aapki fasal ab Marketplace mein dikh rahi hai.',
      cropFormError: 'Kripya fasal ka naam, sahi matra aur rate bharein.',
      offerAcceptedMsg: 'Offer accept ho gaya aur Order Tracking mein jud gaya.',
      offerDeclinedMsg: 'Buyer ka offer decline kar diya gaya.',
      noListingsTitle: 'Abhi koi fasal list nahi hui',
      noListingsDesc: 'Apni pehli fasal daalne ke liye upar "Nayi Fasal Jodein" dabayein.',
      noOffersTitle: 'Abhi koi naya offer nahi hai',
      noOffersDesc: 'Buyers ke bheje gaye offers yahan dikhayi denge.',
      transportUpdatedMsg: 'Trip status update ho gaya.',
      noAssignedTrips: 'Abhi koi assigned trip nahi hai. Left side se open pickup load accept karein.',
      viewMarketBtn: 'Market Kholein',
      viewOrderBtn: 'Order Track Karein',
      offerQtyError: 'Kripya available stock ke andar sahi quantity daalein.',
      offerPriceError: 'Kripya sahi offer rate daalein.',
      pinError: 'Kripya 4-digit PIN daalein ya neeche 1-Tap Demo chunein.',
      priceQtyError: 'Kripya kam se kam 1 quintal quantity daalein.',
      voiceEmptyError: 'Kripya pehle bolein ya apna sawal type karein.',
      speechUnsupportedNote: 'Is browser mein audio playback available nahi hai, kripya neeche jawab padhein.',
      calculatingText: 'Price guidance tayyar ho rahi hai...',
      prefillDraftBanner: 'FasalDeal Assistant ne yeh draft bhara hai. Kripya details check karein aur confirm karne ke liye "Fasal Publish Karein" dabayein.',
    },
    chatbot: {
      name: 'FasalDeal Assistant',
      subtitle: 'Hindi, English aur Hinglish mein aasan madad',
      openBtnLabel: 'FasalDeal Assistant',
      minimizeLabel: 'Chat chhota karein',
      closeLabel: 'Chat band karein',
      clearLabel: 'Nayi chat',
      micStartLabel: 'Bolkar poochein',
      micStopLabel: 'Sunna rokein',
      speakOnLabel: 'Voice jawab chalu',
      speakOffLabel: 'Voice jawab band',
      replayLabel: 'Sunein',
      inputPlaceholder: 'Fasal bechne, mandi bhav, buyer ya order ke baare mein poochein...',
      sendLabel: 'Bhejein',
      thinkingText: 'FasalDeal Assistant check kar raha hai...',
      micUnavailableText: 'Yahan mic available nahi hai. Aap neeche type karke aasani se pooch sakte hain.',
      voiceUnsupportedText: 'Is browser mein audio playback supported nahi hai.',
      roleContextVisitor: 'Visitor Guide',
      roleContextFarmer: 'Kisan Madad',
      roleContextBuyer: 'Buyer Madad',
      roleContextTransport: 'Transport Madad',
      welcomeVisitor: 'Namaste! Main FasalDeal Assistant hoon. FasalDeal kisanon, buyers aur transport partners ko ek saath jodta hai. Aaj main aapki kya madad karoon?',
      welcomeFarmer: 'Namaste! Main aapko fasal list karne, buyer offers samajhne aur mandi rate check karne mein madad kar sakta hoon.',
      welcomeBuyer: 'Hello! Main aapko available fasal dhundhne, listings compare karne aur apna order track karne mein madad kar sakta hoon.',
      welcomeTransport: 'Hello! Main aapko pickup requests samajhne, quotation aur delivery status update karne mein madad kar sakta hoon.',
      suggestedLabel: 'Yeh sawal pooch kar dekhein:',
      suggestedQuestions: [
        'Main apni fasal kaise bech sakta hoon?',
        'Aaj aalu (potato) ka mandi bhav kya hai?',
        'Main buyers kaise dhundh sakta hoon?',
        'Main apna order kaise track karoon?',
        'Transport partner ke roop mein kaise register karoon?',
      ],
      confirmPrefillBtn: 'Form mein Check aur Confirm Karein',
      confirmNavigateBtn: 'Suggested Page Kholein',
      confirmationNote: 'Bina aapki confirmation ke koi listing publish ya payment nahi hoga.',
      offlineErrorTitle: 'Abhi AI assistant connect nahi ho paaya',
      offlineErrorBody: 'Network check karein ya neeche diye gaye direct pages kholein:',
      retryBtn: 'Dobara Try Karein',
      quickLinksLabel: 'Quick pages:',
    },
    buyerFarmerChat: {
      chatsBtn: 'Chats',
      drawerTitle: 'Buyer – Farmer Chats',
      drawerSubtitle: 'Buyer aur Kisan ke beech private deal baat-cheet.',
      requestChatBtn: 'Request Chat',
      statusPendingBtn: 'Pending',
      statusAcceptedBtn: 'Open Chat',
      statusRejectedBtn: 'Declined',
      ownListingBtn: 'Aapki Listing',
      statusPendingLabel: 'Pending',
      statusAcceptedLabel: 'Accepted',
      statusRejectedLabel: 'Rejected',
      rejectedNotice: 'Kisan ne yeh chat request decline kar di hai.',
      farmerSectionTitle: 'Chat Requests & Buyer Chats',
      farmerSectionSubtitle: 'Buyers ke chat requests dekhein aur private chat mein deal finalize karein.',
      incomingRequestsTitle: 'Naye Chat Requests',
      conversationsTitle: 'Chats',
      noIncomingRequests: 'Abhi kisi buyer ka pending chat request nahi hai.',
      noConversations: 'Abhi koi chat nahi hai. Buyer kisi bhi crop par "Request Chat" daba sakta hai.',
      acceptChatBtn: 'Accept',
      rejectChatBtn: 'Reject',
      openChatBtn: 'Open Chat',
      unreadLabel: 'unread',
      backToListBtn: 'Sabhi Chats',
      liveModeBadge: 'Live Cloud Chat',
      demoModeBadge: 'Local Session Preview',
      liveModeNote: 'Firebase par live private chat — sirf buyer aur kisan hi messages dekh sakte hain.',
      demoModeNote: 'Sample crops ke liye local demo preview (device sync nahi). Live chat ke liye Google Sign-In karein.',
      googleSignInBtn: 'Live Chat ke Liye Google Sign-In',
      googleSignedInAs: 'Cloud Account:',
      signOutFirebaseBtn: 'Google Sign Out',
      privacyNotice: 'Phone aur email private rehte hain — deal terms yahin surakshit discuss karein.',
      messagePlaceholder: 'Price, quality ya transport ke baare mein likhein...',
      sendMsgBtn: 'Send',
      noMessagesYet: 'Chat accept ho gayi! Neeche topic tap karein ya message bhejkar baat shuru karein.',
      topicsTitle: 'Deal Topics Discuss Karein (Tap karein)',
      topicPrice: 'Crop Price',
      topicQuantity: 'Quantity',
      topicQuality: 'Crop Quality',
      topicTransport: 'Transport',
      topicDeliveryDate: 'Delivery Date',
      topicPaymentTerms: 'Payment Terms',
      dealPanelTitle: 'Deal Terms Confirmation',
      dealPanelSubtitle: 'Chat karne se order auto-create nahi hota. Dono confirm karein tabhi order banega.',
      toggleDealBtn: 'Deal Terms',
      fieldPrice: 'Agreed Price (₹ / Quintal)',
      fieldQuantity: 'Quantity (Quintals)',
      fieldQuality: 'Crop Quality Grade',
      fieldTransport: 'Transport Mode',
      fieldDeliveryDate: 'Delivery Date',
      fieldPaymentTerms: 'Payment Terms',
      proposeTermsBtn: 'Deal Terms Bhejein',
      updateTermsBtn: 'Terms Update Karein',
      confirmTermsBtn: 'Terms Confirm Karein',
      buyerConfirmedLabel: 'Buyer Confirmed',
      farmerConfirmedLabel: 'Farmer Confirmed',
      waitingBuyerConfirm: 'Buyer Confirmation Baaki',
      waitingFarmerConfirm: 'Farmer Confirmation Baaki',
      bothConfirmedNote: 'Buyer aur Farmer dono ne terms confirm kar liye hain! Ab order banayein.',
      createOrderBtn: 'Create Confirmed Order',
      orderCreatedBanner: 'Dono ki sahmati se confirmed order ban gaya.',
      viewCreatedOrderBtn: 'Order Track Karein',
      noAutoOrderNote: 'Order sirf dono ke review aur confirm karne ke baad banega.',
      requestSentBanner: 'Farmer ko chat request bhej di gayi hai.',
      duplicateRequestNote: 'Is crop listing ke liye request pehle se maujood hai.',
      dealValidationError: 'Kripya sahi price, quantity, transport, delivery date aur payment terms daalein.',
    },
    connections: {
      pageTitle: 'My Connections',
      pageSubtitle: 'Aapke trusted FasalDeal network mein jude Farmers, Buyers aur Transport Partners.',
      requestsPageTitle: 'Connection Requests',
      requestsPageSubtitle: 'Aaye hue requests Accept ya Reject karein aur bheje gaye requests dekhein.',
      connectBtn: 'Connect',
      requestSentBtn: 'Request Sent',
      acceptRejectLabel: 'Accept / Reject',
      acceptBtn: 'Accept',
      rejectBtn: 'Reject',
      connectedBtn: 'Connected',
      declinedBtn: 'Declined',
      messageBtn: 'Message',
      removeBtn: 'Remove',
      confirmRemoveBtn: 'Confirm Remove',
      cancelRemoveBtn: 'Keep',
      incomingTitle: 'Incoming Requests',
      sentTitle: 'Sent Requests',
      myConnectionsTitle: 'Accepted Connections',
      discoverTitle: 'Farmers, Buyers aur Transport Partners Dhundhein',
      discoverSubtitle: 'Direct baat-cheet aur kaam ke liye verified profiles se connect karein.',
      filterAll: 'Sabhi Roles',
      filterFarmers: 'Farmers',
      filterBuyers: 'Buyers',
      filterTransport: 'Transport Partners',
      noConnectionsTitle: 'Abhi koi connection nahi hai',
      noConnectionsDesc: 'Neeche ya Marketplace mein kisi bhi Farmer, Buyer ya Transport Partner par "Connect" dabayein.',
      noIncomingTitle: 'Koi incoming connection request nahi hai',
      noIncomingDesc: 'Jab koi doosra user aapko request bhejega, woh yahan aur Notification Bell mein dikhega.',
      noSentTitle: 'Koi sent request nahi hai',
      noSentDesc: 'Aapne jo connection requests bheje hain unka status yahan dikhega.',
      notificationsTitle: 'Notifications',
      noNotifications: 'Abhi koi notification nahi hai.',
      markAllReadBtn: 'Sab read mark karein',
      notifReqSuffix: 'ne aapko connection request bheja hai.',
      notifAccSuffix: 'ne aapka connection request accept kar liya.',
      liveCloudBadge: 'Live Cloud Sync',
      demoPreviewBadge: 'Demo Preview',
      liveCloudNote: 'Connections Firebase mein save hote hain aur sirf connected users hi private message kar sakte hain.',
      demoPreviewNote: 'Sample profiles local session preview mein hain. Real cloud users se connect karne ke liye Google Sign-In karein.',
      googleSignInRequired: 'Live cloud connection request bhejne ke liye Google Sign-In karein.',
      selfConnectBlocked: 'Aap khud ko connection request nahi bhej sakte.',
      duplicateBlocked: 'Is user ke saath request ya connection pehle se maujood hai.',
      requestSentSuccess: 'Connection request bhej diya gaya hai.',
      acceptedSuccess: 'Connection accept ho gaya! Ab aap private chat kar sakte hain.',
      rejectedSuccess: 'Connection request reject kar diya gaya.',
      removedSuccess: 'Connection remove ho gaya aur private chat access band kar diya gaya.',
      simulateIncomingBtn: 'Demo Preview: Sample Request Paayein',
      simulateIncomingDesc: 'Single browser demo mode test kar rahe hain? Incoming notification aur Accept/Reject preview karne ke liye tap karein.',
      directChatLabel: 'Connected Network Chat',
      directChatSubtitle: 'Sirf connected users ke beech private baat-cheet.',
      removedChatBlocked: 'Yeh connection remove ho chuka hai, isliye private chat locked hai.',
      viewRequestsBtn: 'Connection Requests',
      viewConnectionsBtn: 'My Connections',
    },
    footer: {
      tagline: 'Rural India ke liye simple aur seedha agricultural marketplace.',
      disclaimer:
        'Frontend demo preview: sample numbers aur milestone data ke saath. Koi live mandi feed, real payment ya GPS tracking nahi hai.',
      linksTitle: 'Platform Pages',
      rolesTitle: 'Role Dashboards',
    },
  },
};
