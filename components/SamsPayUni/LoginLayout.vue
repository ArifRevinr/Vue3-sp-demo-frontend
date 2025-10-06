<template>
    <section class="login">
        <!-- BEGIN: Content-->
        <div class="app-content content ">
            <div class="content-overlay"></div>
            <div class="header-navbar-shadow"></div>
            <div class="content-wrapper">
                <div class="content-header row">
                </div>
                <div class="content-body">
                    <div class="auth-wrapper auth-v2">
                        <div class="auth-inner row m-0">
                            <!-- Brand logo-->
                            <a class="brand-logo" href="javascript:void(0);" v-if="$store.state.site.university.logo_url">
                               <img :src="cn($store.state.site , 'university.logo_url')" width="175" v-on:error="img_on_error" />
                            </a>
                            <!-- /Brand logo-->
                            <!-- Left Text-->
                            <div class="d-none d-lg-flex col-lg-8 align-items-center p-5 login_cover_image">
                                <template v-if="$store.state.site.university.cover_url">
                                    <img :src="cn($store.state.site , 'university.cover_url')" alt="Login V2" v-on:error="img_on_error" />
                                </template>
                            </div>
                            <!-- /Left Text-->
                            <!-- Login-->
                            <slot></slot>
                            <!-- /Login-->
                        </div>
                    </div>
                </div>
            </div>
        </div>
    
    
    
    </section>
    </template>
    
    <script>
    
    export default {
        name: 'LoginLayout',
        methods: {
        },
        created: function(){
            this.setup_urls();
            localStorage.removeItem('uni_api_token');
        },
        mounted: function(){
            var jq=this.jq();
            jq('body').addClass('blank-page');
        },
    }
    </script>
    
    <style scoped>
    @import "../../static/vuexy/app-assets/css/pages/page-auth.css";
    
    .login_cover_image {
        position: relative;
    }
    
    .login_cover_image img {
        position: absolute;
        left: 0;
        left: 0;
        top: 0;
        height: 100%;
        width: 100%;
    }
    .copyright{
        position: absolute;
        bottom: 0;
        left: 90px;
        color:#d8d6de;
    }
    </style>
    