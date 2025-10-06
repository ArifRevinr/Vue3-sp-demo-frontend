<template>

<login-layout>
    <!-- Login-->
    <div class="d-flex col-lg-4 align-items-center auth-bg px-2 p-lg-5">
        <div class="col-12 col-sm-8 col-md-6 col-lg-12 px-xl-2 mx-auto">
            <button class="btn btn-outline-primary toast-basic-toggler mt-2" style="display:none">Toast</button>
            <h2 class="card-title font-weight-bold mb-1">Welcome !</h2>
            <p class="card-text mb-2">Please Sign-in to the {{ cn(this.$store.state.site, 'university.name', 'Loading...') }} Commission Management System.</p>
            <div class="auth-login-form mt-2">
                <div class="form-group">
                    <label class="form-label">Email</label>
                    <input class="form-control" type="text" placeholder="Email Address" aria-describedby="login-email" autofocus="" tabindex="1" v-model="form.login.email" v-on:keyup.enter="login()"/>
                </div>
                <div class="form-group">
                    <div class="d-flex justify-content-between">
                        <label>Password</label>
                        <router-link  to="/forgot-password">
                            <small>Forgot Password?</small>
                        </router-link>

                    </div>
                    <!-- <div class="input-group input-group-merge form-password-toggle">
                        <input class="form-control form-control-merge" type="password" placeholder="Password" aria-describedby="login-password" tabindex="2" v-model="form.login.password"  v-on:keyup.enter="login()"/>
                    </div> -->
                    <div class="input-group input-group-merge form-password-toggle">
                        <input class="form-control form-control-merge" :type="passwordFieldType"
                            placeholder="Password" aria-describedby="login-password" tabindex="2"
                            v-model="form.login.password" v-on:keyup.enter="login()" />
                        <div class="input-group-append">
                            <span class="input-group-text cursor-pointer" @click="togglePasswordVisibility">
                                <i :class="isPasswordVisible ? 'fa fa-eye-slash' : 'fa fa-eye'"></i>
                            </span>
                        </div>
                    </div>
                </div>
<!--                                     <div class="form-group">
                    <div class="custom-control custom-checkbox">
                        <input class="custom-control-input" id="remember-me" type="checkbox" tabindex="3" />
                        <label class="custom-control-label" for="remember-me"> Remember Me</label>
                    </div>
                </div> -->
                <button type="button" class="btn btn-primary btn-block" tabindex="4" v-on:click="login()">Sign in</button>
            </div>
<!--                                 <p class="text-center mt-2"><span>New on our platform?</span><a href="a-re.html"><span>&nbsp;Create an account</span></a></p>
            <div class="divider my-2">
                <div class="divider-text">or</div>
            </div> -->
        </div>
        <p class="text-center copyright">
            <span>Copyright &copy; {{ dYear(new Date()) }}  {{ cn(this.$store.state.site, 'university.name', 'Loading...') }}. All rights reserved.</span>
        </p>
    </div>
    <!-- /Login-->
</login-layout>

</template>

<script>
import LoginLayout from './LoginLayout.vue';

export default {
  components: { LoginLayout },
    name: 'Login',
    metaInfo: {
        titleTemplate: '%s | University Login'
    },
    data: function(){
        return {
            form:{
                login:{
                    email:'',
                    password:''
                }
            },
            passwordFieldType: 'password',
            isPasswordVisible: false,
        };
    },
    methods: {
        reset_forms: function(){
            var ref=this;
            ref.form.login.email='';
            ref.form.login.password='';
        },
        login: async function(){

            var ref=this;
            var jq=ref.jq();
            var url=ref.url('api/v1/uclan/auth/login');
            ref.wait_me('.auth-login-form');

            var form_data=ref.form.login;

            try{

                ref.wait_me('.email-fields', 'hide');
                var res=await jq.post(url, form_data);
                
                ref.reset_forms();

                if(res.data.has_2fa){
                    ref.$router.push(`/login-otp/${res.data.has_2fa}`);
                    ref.alert(res.msg, 'info');
                    return;
                }else{
                    ref.alert(res.msg);
                }

                localStorage.setItem('uni_api_token', res.data.api_token);
                localStorage.setItem('base_url', ref.base_url);
                ref.$store.commit('setApiToken', res.data.api_token);
                ref.ajax_setup('uni_api_token');

                ref.$store.commit('siteInfo', {
                    key: 'auth_user',
                    val: res.data.user
                });
                
                ref.$store.commit('siteInfo', {
                    key: 'permission_disable',
                    val: res.data.permission_disable
                });
                
                ref.$store.commit('siteInfo', {
                    key: 'permissions',
                    val: res.data.permissions
                });

                ref.$store.commit('siteInfo', {
                    key: 'university',
                    val: res.data.university
                });

                if (res.data.user.reset_password == 1) {
                    ref.$router.push('/reset-password');
                } else {
                    this.$router.replace(sessionStorage.getItem('redirectPath') || '/dashboard');
                    sessionStorage.removeItem('redirectPath');
                }


            }catch(err){
                ref.alert(ref.err_msg(err), 'error');
            }finally{
                ref.wait_me('.auth-login-form', 'hide');
            }

        },
        togglePasswordVisibility() {
            this.isPasswordVisible = !this.isPasswordVisible;
            this.passwordFieldType = this.isPasswordVisible ? 'text' : 'password';
        },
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
